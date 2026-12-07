import { Injectable, inject, signal } from '@angular/core';
import {
  Storage,
  deleteObject,
  getDownloadURL,
  listAll,
  ref,
  uploadBytesResumable,
} from '@angular/fire/storage';
import { StorageFileItem } from '../models/snippet.model';

@Injectable({ providedIn: 'root' })
export class StorageService {
  private readonly storage = inject(Storage);

  readonly files = signal<StorageFileItem[]>([]);
  readonly loading = signal<boolean>(false);
  readonly uploadProgress = signal<number | null>(null);
  readonly error = signal<string | null>(null);

  async listUploads(): Promise<void> {
    this.loading.set(true);
    this.error.set(null);
    try {
      const folderRef = ref(this.storage, 'uploads');
      const result = await listAll(folderRef);
      const items = await Promise.all(
        result.items.map(async (itemRef) => ({
          name: itemRef.name,
          fullPath: itemRef.fullPath,
          url: await getDownloadURL(itemRef),
        }))
      );
      items.sort((a, b) => b.name.localeCompare(a.name));
      this.files.set(items);
    } catch (err) {
      const msg = err instanceof Error ? err.message : String(err);
      this.error.set(`Failed to list Storage uploads: ${msg}`);
    } finally {
      this.loading.set(false);
    }
  }

  uploadFile(file: File): Promise<StorageFileItem> {
    this.error.set(null);
    this.uploadProgress.set(0);

    const safeName = file.name.replace(/[^a-zA-Z0-9._-]/g, '_');
    const storagePath = `uploads/${Date.now()}_${safeName}`;
    const storageRef = ref(this.storage, storagePath);

    return new Promise<StorageFileItem>((resolve, reject) => {
      const task = uploadBytesResumable(storageRef, file);
      task.on(
        'state_changed',
        (snapshot) => {
          const pct = snapshot.totalBytes
            ? Math.round((snapshot.bytesTransferred / snapshot.totalBytes) * 100)
            : 0;
          this.uploadProgress.set(pct);
        },
        (err) => {
          this.uploadProgress.set(null);
          this.error.set(`Upload failed: ${err.message}`);
          reject(err);
        },
        async () => {
          try {
            const url = await getDownloadURL(task.snapshot.ref);
            const item: StorageFileItem = {
              name: task.snapshot.ref.name,
              fullPath: task.snapshot.ref.fullPath,
              url,
            };
            this.files.update((prev) => [item, ...prev]);
            this.uploadProgress.set(null);
            resolve(item);
          } catch (err) {
            this.uploadProgress.set(null);
            reject(err);
          }
        }
      );
    });
  }

  async deleteFile(item: StorageFileItem): Promise<void> {
    this.error.set(null);
    const fileRef = ref(this.storage, item.fullPath);
    await deleteObject(fileRef);
    this.files.update((prev) => prev.filter((f) => f.fullPath !== item.fullPath));
  }
}
