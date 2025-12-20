<?php
session_start();
$error_message = '';

// If a user is already logged in, redirect them to the appropriate page
if (isset($_SESSION['user_role'])) {
    if ($_SESSION['user_role'] == 'admin') {
        header('Location: admin.php');
    } else {
        header('Location: quiz_selection.php');
    }
    exit();
}

// Handle the form submission
if ($_SERVER['REQUEST_METHOD'] == 'POST') {
    include 'db.php';
    $username = $_POST['username'];
    $password = $_POST['password'];

    // Prepare a statement to prevent SQL injection
    $stmt = $conn->prepare("SELECT password_hash, role FROM users WHERE username = ?");
    $stmt->bind_param("s", $username);
    $stmt->execute();
    $stmt->store_result();

    // Check if the username exists
    if ($stmt->num_rows > 0) {
        $stmt->bind_result($hashed_password, $role);
        $stmt->fetch();

        // Verify the password against the stored hash
        if (password_verify($password, $hashed_password)) {
            // Password is correct, so create the session variables
            $_SESSION['username'] = $username;
            $_SESSION['user_role'] = $role;

            // Redirect based on the user's role
            if ($role === 'admin') {
                header('Location: admin.php');
            } else {
                header('Location: quiz_selection.php');
            }
            exit();
        }
    }
    
    // If the username was not found or the password was incorrect
    $error_message = 'Invalid username or password.';
    $stmt->close();
    $conn->close();
}
?>
<!DOCTYPE html>
<html lang="en">
<head>
     <meta charset="UTF-8">
     <meta name="viewport" content="width=device-width, initial-scale=1.0">
     <title>Exam Login</title>
     <style>
          body { font-family: Arial, sans-serif; background: #f4f4f4; display: flex; justify-content: center; align-items: center; height: 100vh; margin: 0; }
          .login-container { background: #fff; padding: 20px 30px; border-radius: 12px; box-shadow: 0 0 10px rgba(0, 0, 0, 0.2); width: 320px; text-align: center; }
          h2 { color: #333; }
          input { width: 100%; box-sizing: border-box; padding: 12px; margin: 10px 0; border: 1px solid #ccc; border-radius: 6px; }
          button { display: inline-block; width: 100%; padding: 12px; margin-top: 10px; border: none; border-radius: 8px; background: #2F81F7; color: white; cursor: pointer; font-size: 16px; font-weight: bold; }
          button:hover { background: #0f5cd7; }
          .error { color: #d9534f; margin-top: 10px; }
     </style>
</head>
<body>
     <div class="login-container">
          <h2>Exam Login</h2>
          <form method="post">
               <input type="text" name="username" placeholder="Enter Username" required>
               <input type="password" name="password" placeholder="Enter Password" required>
               <button type="submit">Login</button>
               <?php if ($error_message): ?>
                    <p class="error"><?php echo htmlspecialchars($error_message); ?></p>
               <?php endif; ?>
          </form>
     </div>
</body>
</html>