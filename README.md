# Contact Book Application

A modern contact management web application built with Vue 3, Vue Router 4, and Vite. This application allows users to manage their contacts with full create, read, update, and delete functionality, with data persisted in browser local storage.

Live Site URL: [Live View](https://delightful-chaja-de1d5b.netlify.app/)
## Features

- View all contacts sorted alphabetically by last name
- Search and filter contacts by first name or last name
- View detailed information for each contact
- Add new contacts with multiple fields
- Edit existing contact information
- Delete contacts with confirmation
- Fully responsive design for mobile, tablet, and desktop
- Modern and intuitive user interface
- Data persistence using browser local storage

## Technologies Used

- Vue 3 - Progressive JavaScript framework
- Vue Router 4 - Official router for Vue.js
- Vite - Next generation frontend tooling
- JavaScript (ES6+)
- CSS3 with modern styling

## Project Structure

```
contact-book/
├── src/
│   ├── components/
│   │   ├── ContactForm.vue
│   │   ├── ContactList.vue
│   │   └── SearchBar.vue
│   ├── composables/
│   │   └── useLocalStorage.js
│   ├── router/
│   │   └── index.js
│   ├── views/
│   │   ├── HomeView.vue
│   │   ├── ContactDetailView.vue
│   │   ├── AddContactView.vue
│   │   └── EditContactView.vue
│   ├── App.vue
│   ├── main.js
│   └── style.css
├── .gitignore
├── index.html
├── package.json
├── vite.config.js
└── README.md
```

## Installation

1. Clone the repository
2. Navigate to the project directory
3. Install dependencies:
   ```
   npm install
   ```

## Development

To run the development server:

```
npm run dev
```

The application will be available at http://localhost:5173

## Building for Production

To create a production build:

```
npm run build
```

To preview the production build:

```
npm run preview
```

## Usage

### Adding a Contact
1. Click the "Add New Contact" button on the home page
2. Fill in the contact information (First Name, Last Name, and Email are required)
3. Click "Add Contact" to save
4. Add 3-4 contacts to test everything.
   
### Viewing Contact Details
1. Click on any contact card from the home page
2. View all stored information for that contact

### Editing a Contact
1. Navigate to a contact's detail page
2. Click the "Edit Contact" button
3. Modify the information as needed
4. Click "Update Contact" to save changes

### Deleting a Contact
1. Navigate to a contact's detail page
2. Click the "Delete Contact" button
3. Confirm the deletion when prompted

### Searching Contacts
1. Use the search bar on the home page
2. Type a first name or last name to filter the contact list
3. Results update in real-time as you type

## Data Storage

All contact data is stored locally in your browser using the Local Storage API. This means your contacts persist between sessions but are specific to the browser and device you are using.

## Browser Compatibility

This application works best in modern browsers that support:
- ES6+ JavaScript features
- CSS Grid and Flexbox
- Local Storage API

Recommended browsers:
- Chrome 90+
- Firefox 88+
- Safari 14+
- Edge 90+

## License

Project is developed as part of a Web Development IV assignment.
