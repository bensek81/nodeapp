114

Tue Oct 12 2021 10:12:13 GMT+0000 (temps universel coordonné)

 Download multiple files as zip in PHP

< ? php /* create a compressed zip file */
function createZipArchive($files = array(), $destination = '', $overwrite = false) {
    if (file_exists($destination) && !$overwrite) {
        return false;
    }
    $validFiles = array();
    if (is_array($files)) {
        foreach($files as $file) {
            if (file_exists($file)) {
                $validFiles[] = $file;
            }
        }
    }
    if (count($validFiles)) {
        $zip = new ZipArchive();
        if ($zip - > open($destination, $overwrite ? ZIPARCHIVE::OVERWRITE : ZIPARCHIVE::CREATE) == true) {
            foreach($validFiles as $file) {
                $zip - > addFile($file, $file);
            }
            $zip - > close();
            return file_exists($destination);
        } else {
            return false;
        }
    } else {
        return false;
    }
}
$fileName = 'myzipfile.zip';
$files = array('uploads/profile1.jpeg', 'uploads/profile2.jpeg');
$result = createZipArchive($files, $fileName);
header("Content-Disposition: attachment; filename=\"".$fileName.
    "\"");
header("Content-Length: ".filesize($fileName));
readfile($fileName); ? >

