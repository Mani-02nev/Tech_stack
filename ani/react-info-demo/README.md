# React Student Database Demo

A modern, beautiful React.js application for collecting and displaying student information in a database format.

## Features

✨ **Simple Form** - Clean registration form with just 3 fields:
- Name
- Age  
- Registration Number

📊 **Database View** - Professional table display showing:
- Serial numbers
- All student records
- Total record count
- Delete functionality for each record

💾 **Persistent Storage** - Data is automatically saved to browser's localStorage

🎨 **Premium Design** - Modern UI with:
- Glassmorphism effects
- Purple gradient color scheme
- Smooth animations and transitions
- Fully responsive design

## How to Use

### Running the Application

1. **Start the development server:**
   ```bash
   cd react-info-demo
   npm start
   ```

2. **Open your browser** to `http://localhost:3000`

### Using the Application

1. **Add Records:**
   - Fill out the form with student information
   - Click "Add to Database" button
   - Form automatically resets for next entry

2. **View Database:**
   - Click "Display" in the navigation
   - See all records in a table format
   - View total record count

3. **Delete Records:**
   - Click the 🗑️ icon next to any record
   - Confirm deletion when prompted

4. **Print Database:**
   - Click "Print Database" button on display page
   - Browser print dialog will open

## Project Structure

```
react-info-demo/
├── src/
│   ├── components/
│   │   ├── FormPage.js      # Registration form component
│   │   ├── DisplayPage.js   # Database table display
│   │   └── Header.js        # Navigation header
│   ├── App.js               # Main app with routing & state
│   ├── App.css              # Complete styling system
│   └── index.css            # Global styles
├── package.json
└── README.md
```

## Technologies Used

- **React** - UI framework
- **React Router** - Navigation between pages
- **localStorage** - Data persistence
- **CSS3** - Modern styling with glassmorphism

## Features in Detail

### Data Persistence
All student records are automatically saved to the browser's localStorage, so your data persists even after closing the browser.

### Form Validation
All fields are required and validated:
- Name: Text input (required)
- Age: Number input, 1-120 (required)
- Registration Number: Text input (required)

### Responsive Design
The application works beautifully on all screen sizes:
- Desktop: Full table layout
- Tablet: Optimized spacing
- Mobile: Compact, touch-friendly interface

## Demo Data

Try adding these sample students:
- Alice Johnson, Age: 20, Regno: REG001
- Bob Smith, Age: 22, Regno: REG002
- Charlie Brown, Age: 21, Regno: REG003

---

**Created for React.js demonstration purposes**
