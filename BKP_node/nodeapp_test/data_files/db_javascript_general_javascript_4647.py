==============================
 uwp file open picker  
==============================
// Create the picker object and set options var openPicker = new Windows.Storage.Pickers.FileOpenPicker(); openPicker.viewMode = Windows.Storage.Pickers.PickerViewMode.thumbnail; openPicker.suggestedStartLocation = Windows.Storage.Pickers.PickerLocationId.picturesLibrary; // Users expect to have a filtered view of their folders depending on the scenario. // For example, when choosing a documents folder, restrict the filetypes to documents for your application. openPicker.fileTypeFilter.replaceAll([".png", ".jpg", ".jpeg"]);  // Open the picker for the user to pick a file openPicker.pickSingleFileAsync().then(function (file) {     if (file) {         // Application now has read/write access to the picked file         WinJS.log && WinJS.log("Picked photo: " + file.name, "sample", "status");     } else {         // The picker was dismissed with no selected file         WinJS.log && WinJS.log("Operation cancelled.", "sample", "status");     } });
FileOpenPicker openPicker = new FileOpenPicker(); openPicker.ViewMode = PickerViewMode.Thumbnail; openPicker.SuggestedStartLocation = PickerLocationId.PicturesLibrary; openPicker.FileTypeFilter.Add(".jpg"); openPicker.FileTypeFilter.Add(".jpeg"); openPicker.FileTypeFilter.Add(".png");  StorageFile file = await openPicker.PickSingleFileAsync(); if (file != null) {     // Application now has read/write access to the picked file     OutputTextBlock.Text = "Picked photo: " + file.Name; } else {     OutputTextBlock.Text = "Operation cancelled."; }
  
==============================
4647 at  Tue Oct 12 2021 13:34:02 GMT+0100 (GMT+01:00)
==============================
