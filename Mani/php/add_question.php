<?php
// session_start();
// // Security check: only admins can access
// if (!isset($_SESSION['user_role']) || $_SESSION['user_role'] !== 'admin') {
//     header('Location: index.php');
//     exit();
// }

include 'db.php';
$message = '';

if ($_SERVER["REQUEST_METHOD"] == "POST") {
    $unit = $_POST['unit'];
    $question = $_POST['question'];
    $option1 = $_POST['option1'];
    $option2 = $_POST['option2'];
    $option3 = $_POST['option3'];
    $option4 = $_POST['option4'];
    $correct = $_POST['correct'];

    $stmt = $conn->prepare("INSERT INTO questions (unit, question, option1, option2, option3, option4, correct) VALUES (?, ?, ?, ?, ?, ?, ?)");
    $stmt->bind_param("isssssi", $unit, $question, $option1, $option2, $option3, $option4, $correct);

    if ($stmt->execute()) {
        $message = "<div class='alert alert-success'>Question Added Successfully!</div>";
    } else {
        $message = "<div class='alert alert-danger'>Error: " . $stmt->error . "</div>";
    }
    $stmt->close();
}
?>
<!DOCTYPE html>
<html lang="en">
<head>
    <title>Add Question</title>
    <link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/bootstrap@5.3.3/dist/css/bootstrap.min.css">
</head>
<body class="container mt-5">
    <h2>Add Question</h2>
    
    <?php echo $message; ?>

    <form method="post">
        <div class="mb-3">
            <label class="form-label">Unit</label>
            <input type="number" name="unit" class="form-control" required>
        </div>
        <div class="mb-3">
            <label class="form-label">Question</label>
            <textarea name="question" class="form-control" required></textarea>
        </div>
        <div class="mb-3"><label>Option 1</label><input type="text" name="option1" class="form-control" required></div>
        <div class="mb-3"><label>Option 2</label><input type="text" name="option2" class="form-control" required></div>
        <div class="mb-3"><label>Option 3</label><input type="text" name="option3" class="form-control" required></div>
        <div class="mb-3"><label>Option 4</label><input type="text" name="option4" class="form-control" required></div>
        <div class="mb-3">
            <label class="form-label">Correct Option Number (Enter 1, 2, 3, or 4)</label>
            <input type="number" name="correct" min="1" max="4" class="form-control" required>
        </div>
        <button type="submit" class="btn btn-primary">Save Question</button>
        <a href="admin.php" class="btn btn-secondary">⬅ Back to Dashboard</a>
    </form>
</body>
</html>