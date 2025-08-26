
// Import the 'fs' module
const fs = require('fs');

// Write data to a new file
fs.writeFile('simplefile.txt', 'This is the first line.\n', (err) => {
  if (err) throw err;
  console.log('File created and data written.');

// Read the file
  fs.readFile('simplefile.txt', 'utf8', (err, data) => {
    if (err) throw err;
    console.log('File content after writing:');
    console.log(data);


    // Append more data to the file
    fs.appendFile('simplefile.txt', 'This is an appended line.\n', (err) => {
      if (err) throw err;
      console.log('Data appended to file.');

    
      // Read the file again
      fs.readFile('simplefile.txt', 'utf8', (err, updatedData) => {
        if (err) throw err;
        console.log('File content after appending:');
        console.log(updatedData);

    // Delete the file
        fs.unlink('simplefile.txt', (err) => {
          if (err) throw err;
          console.log('File deleted successfully.');
        });

         });
         });

      });



     });

