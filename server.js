const express = require('express');
const app = express();
const port = 3000;

// Set EJS as the view engine
app.set('view engine', 'ejs');

// Middleware: This is crucial for Express to parse data 
// sent via POST requests (form submissions)
app.use(express.urlencoded({ extended: true }));

// 1. Endpoint to display the form
app.get('/', (req, res) => {
    // Renders the 'index.ejs' file (the form)
    res.render('index');
});

// Start the server
app.listen(port, () => {
    console.log(`Server running at http://localhost:${port}`);
});
// ... (existing code for setup and the app.get('/') route) ...

// 2. Endpoint to handle the form submission (POST request)
app.post('/submit', (req, res) => {
    // The submitted data is available in req.body
    const { username, email } = req.body; 

    console.log(`Form Submitted: Username=${username}, Email=${email}`);

    // Server-Side Rendering: Render the 'result.ejs' template 
    // and pass the data (username, email) to it.
    res.render('result', { 
        submittedUsername: username, 
        submittedEmail: email 
    });
});

// ... (existing code for app.listen) ...