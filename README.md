Offline Multi-User Notes App

A simple offline notes application built using React Native (Expo) as part of the assigned internship task. The app allows multiple users to create accounts on the same device, log in offline, and manage their personal notes with optional images.

This README contains:
 - Assignment requirements
 - Steps to install and run the app on any device
 - Instructions for testing all required functionality
 - APK usage
 - Libraries used and known issues 

Assignment Requirements Implemented
1. Authentication (Offline Only)

* Sign Up and Login screens
* Users stored locally using AsyncStorage
* Each username must be unique
* Each user sees only their own notes
* Multiple users supported on the same device

2. Notes Management

* Create notes
* Edit notes
* Delete notes
* Notes contain:
  * Title
  * Body
  * Optional image
* List shows title, preview text, and image thumbnail

3. Image Support

* Pick image from gallery
* Capture image from camera
* Images persist across app restarts

4. Search and Sort

* Search notes by title or body
* Sorting options:
  * Last Updated (newest to oldest / oldest to newest)
  * Title (A to Z / Z to A)
* Search and sort work together

5. Logout

* Logs out and returns to login screen
* Allows switching between users

6. Submission Requirements

* GitHub repository
* Final release APK included in apk/ folder
* README provided

How to Install and Run the App

Option A: Using the APK (For Reviewers)

1. Open the apk folder in this repository.
2. Download the OfflineNotesApp.apk file.
3. Transfer it to an Android device.
4. Install it (enable installation from unknown sources if prompted).
5. Open the app. Internet is not required.

Option B: Running with Expo (For Developers)

1. Clone the repository:
   git clone <repo_url>
   cd OfflineNotesApp

2. Install dependencies:
   npm install

3. Install required Expo packages:
   npm install @react-navigation/native @react-navigation/native-stack
   npm install @react-native-async-storage/async-storage
   npx expo install react-native-screens react-native-safe-area-context
   npx expo install expo-image-picker

4. Start the project:
   npx expo start

5. Open the app on a device:

* Install the Expo Go app on Android/iOS
* Scan the QR code shown in the terminal or browser

Testing Instructions (For Reviewers)

1. Create multiple accounts

* Open the app
* Sign up User A
* Log out and sign up User B
* Each user should have their own notes

2. Notes functionality

* Create a new note
* Add title and body
* Add an image (camera or gallery)
* Save the note
* Edit the note and check that Last Updated changes
* Delete the note

3. Image persistence

* Create a note with an image
* Close the app completely
* Reopen it and log in
* The image should still appear

4. Search

* Create several notes
* Use the search bar to filter by title or body text

5. Sorting

* Test sorting by Last Updated (both directions)
* Test sorting by Title (A-Z and Z-A)

6. Logout and user switching

* Log out
* Log in with another user
* Notes should not overlap between users

Folder Structure

OfflineNotesApp/

* App.js
* apk/

  * OfflineNotesApp.apk
* assets/
* src/

  * navigation/
  * screens/
  * storage/
  * components/
* README.md

Libraries Used

* React Native
* Expo
* React Navigation (Native Stack)
* AsyncStorage
* Expo Image Picker

Known Issues

* Images are stored as file URIs; very old images may break if the OS clears cached files.
* Login state does not persist after restart (intentional as per assignment).

Notes

This project was created specifically for the Offline Multi-User Notes App assignment and fulfills all required features.
