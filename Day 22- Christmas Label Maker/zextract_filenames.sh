#!/bin/bash

# Specify the folder path
FOLDER_PATH="./icons"

# Check if the folder exists
if [ ! -d "$FOLDER_PATH" ]; then
    echo "Folder does not exist: $FOLDER_PATH"
    exit 1
fi

# Create an array to hold file names
file_names=()

# Loop through files in the folder and add to the array
for file in "$FOLDER_PATH"/*; do
    # Extract the file name (without the full path)
    file_name=$(basename "$file")
    file_names+=("$file_name")
done

# Print the array of file names
echo "File names in the folder:"
printf "%s\n" "${file_names[@]}"


