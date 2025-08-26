const fs = require('fs');

// Write data to a new file
fs.writeFile('example.txt', 'This is the first line.\n', (err) => {
  if (err) throw err;
  console.log('File created and data written.');

  // Read the file
  fs.readFile('example.txt', 'utf8', (err, data) => {
    if (err) throw err;
    console.log('File content after writing:');
    console.log(data);

    // Append more data to the file
    fs.appendFile('example.txt', 'This is an appended line.\n', (err) => {
      if (err) throw err;
      console.log('Data appended to file.');

      // Read the file again
      fs.readFile('example.txt', 'utf8', (err, updatedData) => {
        if (err) throw err;
        console.log('File content after appending:');
        console.log(updatedData);

        // Rename the file before deleting
        fs.rename('example.txt', 'renamed_example.txt', (err) => {
          if (err) throw err;
          console.log('File renamed successfully.');

          // Delete the renamed file
          fs.unlink('renamed_example.txt', (err) => {
            if (err) throw err;
            console.log('File deleted successfully.');
          });

        });
      });
    });
  });
});
