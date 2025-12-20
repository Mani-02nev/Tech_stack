<?php
session_start();

// // Security check: only admins can access this page
// if (!isset($_SESSION['user_role']) || $_SESSION['user_role'] !== 'admin') {
//     header('Location: index.php');
//     exit();
// }
?>
<!DOCTYPE html>
<html lang="en">
<head>
     <title>Admin Dashboard</title>
     <link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/bootstrap@5.3.3/dist/css/bootstrap.min.css">
</head>
<body class="container mt-5">
    <div class="d-flex justify-content-between align-items-center mb-4">
        <h1>Admin Dashboard</h1>
        <a href="logout.php" class="btn btn-danger">Logout</a>
    </div>

    <!-- <p>Welcome, <?php echo htmlspecialchars($_SESSION['username']); ?>!</p> -->
    
    <div class="list-group">
        <a href="add_question.php" class="list-group-item list-group-item-action">➕ Add Question</a>
        <a href="view_questions.php" class="list-group-item list-group-item-action">📖 View All Questions</a>
    </div>
</body>
</html>