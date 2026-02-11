<?php
$fp = @fsockopen("smtp.gmail.com", 587, $errno, $errstr, 5);
if (!$fp) {
    echo "Non riesco a connettermi: $errstr ($errno)\n";
} else {
    echo "Connessione riuscita!\n";
    fclose($fp);
}
