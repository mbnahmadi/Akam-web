document.getElementById('container2').style.display = 'none';

document.getElementById('windChart').addEventListener('click', function() {
    document.getElementById('container').style.display = 'flex';
    document.getElementById('container2').style.display = 'none';
});

document.getElementById('waveChart').addEventListener('click', function() {
    document.getElementById('container').style.display = 'none';
    document.getElementById('container2').style.display = 'flex';
});