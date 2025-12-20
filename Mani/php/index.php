<?php
// Session check has been removed to make this page public.
?>
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Select a Quiz</title>
    <link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/bootstrap@5.3.3/dist/css/bootstrap.min.css">
    <style>
        .admin-login-link {
            position: absolute;
            top: 15px;
            right: 15px;
            font-size: 14px;
        }
    </style>
</head>
<body class="container mt-5">
    
    <a href="admin.php" class="admin-login-link">Admin Login</a>

    <div class="text-center mb-4">
        <h1>Select a Quiz</h1>
        <p>Please choose a unit to begin.</p>
    </div>
     
    <div class="card p-4 mx-auto" style="max-width: 500px;">
        <form action="quiz.php" method="get">
            <div class="mb-3">
                <label for="unit" class="form-label">Unit Number</label>
                <input type="number" id="unit" name="unit" class="form-control" value="1" min="1" required>
            </div>
            <button type="submit" class="btn btn-primary w-100">🚀 Start Quiz</button>
        </form>
    </div>
</body>
</html>