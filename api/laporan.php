<?php
require_once "db.php";
if (!isset($_SESSION["user"])) {
    http_response_code(401);
    echo json_encode(["message" => "Silakan login terlebih dahulu"]);
    exit;
}
$user_id = $_SESSION["user"]["id"];
$method = $_SERVER["REQUEST_METHOD"];
$id = isset($_GET["id"]) ? $conn->real_escape_string($_GET["id"]) : null;
switch ($method) {
    case "GET":
        if ($id) {
            $result = $conn->query("SELECT * FROM laporan WHERE id = \"$id\" AND user_id = \"$user_id\"");
            echo json_encode($result->fetch_assoc());
        } else {
            $result = $conn->query("SELECT * FROM laporan WHERE user_id = \"$user_id\" ORDER BY created_at DESC");
            $data = [];
            while ($row = $result->fetch_assoc()) {
                $data[] = $row;
            }
            echo json_encode($data);
        }
        break;
    case "POST":
        $lokasi = $conn->real_escape_string($_POST["lokasi"]);
        $waktu = $conn->real_escape_string($_POST["waktu_laporan"]);
        $jumlah = (int)$_POST["jumlah_kendaraan"];
        $deskripsi = $conn->real_escape_string($_POST["deskripsi"]);
        $status = "Ringan";
        if ($jumlah > 15) $status = "Berat";
        elseif ($jumlah >= 6) $status = "Sedang";
        $foto = "";
        if (isset($_FILES["foto_bukti"]) && $_FILES["foto_bukti"]["error"] == 0) {
            $target_dir = "../uploads/";
            if (!file_exists($target_dir)) mkdir($target_dir, 0777, true);
            $file_ext = pathinfo($_FILES["foto_bukti"]["name"], PATHINFO_EXTENSION);
            $file_name = time() . "_" . uniqid() . "." . $file_ext;
            $target_file = $target_dir . $file_name;
            if (move_uploaded_file($_FILES["foto_bukti"]["tmp_name"], $target_file)) {
                $foto = $file_name;
            }
        }
        if ($id) {
            $update_sql = "UPDATE laporan SET lokasi=\"$lokasi\", waktu_laporan=\"$waktu\", jumlah_kendaraan=\"$jumlah\", status_pelanggaran=\"$status\", deskripsi=\"$deskripsi\"";
            if ($foto != "") {
                $old_res = $conn->query("SELECT foto_bukti FROM laporan WHERE id=\"$id\"");
                $old = $old_res->fetch_assoc();
                if ($old["foto_bukti"] && file_exists("../uploads/".$old["foto_bukti"])) {
                    unlink("../uploads/".$old["foto_bukti"]);
                }
                $update_sql .= ", foto_bukti=\"$foto\"";
            }
            $update_sql .= " WHERE id=\"$id\" AND user_id=\"$user_id\"";
            if ($conn->query($update_sql)) echo json_encode(["message" => "Laporan diperbarui"]);
            else { http_response_code(500); echo json_encode(["message" => $conn->error]); }
        } else {
            $sql = "INSERT INTO laporan (user_id, lokasi, waktu_laporan, jumlah_kendaraan, status_pelanggaran, deskripsi, foto_bukti) VALUES (\"$user_id\", \"$lokasi\", \"$waktu\", \"$jumlah\", \"$status\", \"$deskripsi\", \"$foto\")";
            if ($conn->query($sql)) echo json_encode(["message" => "Laporan disimpan"]);
            else { http_response_code(500); echo json_encode(["message" => $conn->error]); }
        }
        break;
    case "DELETE":
        if ($id) {
            $res = $conn->query("SELECT foto_bukti FROM laporan WHERE id = \"$id\" AND user_id = \"$user_id\"");
            $row = $res->fetch_assoc();
            if ($row && $row["foto_bukti"] && file_exists("../uploads/".$row["foto_bukti"])) unlink("../uploads/".$row["foto_bukti"]);
            $conn->query("DELETE FROM laporan WHERE id = \"$id\" AND user_id = \"$user_id\"");
            echo json_encode(["message" => "Dihapus"]);
        }
        break;
}
