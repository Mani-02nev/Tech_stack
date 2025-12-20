<?php
session_start();
// Security check: only admins can access
if (!isset($_SESSION['user_role']) || $_SESSION['user_role'] !== 'admin') {
    header('Location: index.php');
    exit();
}

include 'db.php';
$message = '';
$row = [];

if (!isset($_GET['id'])) {
    die("No ID specified.");
}
$id = intval($_GET['id']);

if ($_SERVER["REQUEST_METHOD"] == "POST") {
    $unit = $_POST['unit'];
    $question = $_POST['question'];
    $option1 = $_POST['option1'];
    $option2 = $_POST['option2'];
    $option3 = $_POST['option3'];
    $option4 = $_POST['option4'];
    $correct = $_POST['correct'];

    $stmt = $conn->prepare("UPDATE questions SET unit=?, question=?, option1=?, option2=?, option3=?, option4=?, correct=? WHERE id=?");
    $stmt->bind_param("isssssii", $unit, $question, $option1, $option2, $option3, $option4, $correct, $id);

    if ($stmt->execute()) {
        $message = "<div class='alert alert-success'>Question Updated!</div>";
    } else {
        $message = "<div class='alert alert-danger'>Error: " . $stmt->error . "</div>";
    }
    $stmt->close();
}

$stmt = $conn->prepare("SELECT * FROM questions WHERE id = ?");
$stmt->bind_param("i", $id);
$stmt->execute();
$result = $stmt->get_result();
if ($result->num_rows > 0) {
    $row = $result->fetch_assoc();
} else {
    die("Question not found.");
}
$stmt->close();
?>
<!DOCTYPE html>
<html lang="en">
<head>
     <title>Edit Question</title>
     <link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/bootstrap@5.3.3/dist/css/bootstrap.min.css">
</head>
<body class="container mt-5">
     <h2>Edit Question #<?= htmlspecialchars($id) ?></h2>
     <?php echo $message; ?>

     <?php if (!empty($row)): ?>
     <form method="post">
          <div class="mb-3"><label class="form-label">Unit</label><input type="number" name="unit" class="form-control" value="<?= htmlspecialchars($row['unit']) ?>" required></div>
          <div class="mb-3"><label class="form-label">Question</label><textarea name="question" class="form-control" required><?= htmlspecialchars($row['question']) ?></textarea></div>
          <div class="mb-3"><label>Option 1</label><input type="text" name="option1" class="form-control" value="<?= htmlspecialchars($row['option1']) ?>" required></div>
          <div class="mb-3"><label>Option 2</label><input type="text" name="option2" class="form-control" value="<?= htmlspecialchars($row['option2']) ?>" required></div>
          <div class="mb-3"><label>Option 3</label><input type="text" name="option3" class="form-control" value="<?= htmlspecialchars($row['option3']) ?>" required></div>
          <div class="mb-3"><label>Option 4</label><input type="text" name="option4" class="form-control" value="<?= htmlspecialchars($row['option4']) ?>" required></div>
          <div class="mb-3"><label class="form-label">Correct Option Number (1-4)</label><input type="number" name="correct" min="1" max="4" class="form-control" value="<?= htmlspecialchars($row['correct']) ?>" required></div>
          <button type="submit" class="btn btn-primary">Update Question</button>
          <a href="view_questions.php" class="btn btn-secondary">⬅ Back</a>
     </form>
     <?php endif; ?>
</body>
</html>