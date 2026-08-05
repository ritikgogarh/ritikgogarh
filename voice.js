let recognition;
        let output = document.getElementById('output');
        let status = document.getElementById('status');
        let startBtn = document.getElementById('start-btn');
        let stopBtn = document.getElementById('stop-btn');
        let clearBtn = document.getElementById('clearBtn');
        let downloadBtn = document.getElementById('download-btn');


        function startRecording() {
            recognition = new webkitSpeechRecognition();
            recognition.lang = 'en-us';
            recognition.interimResults = false;
            recognition.maxAlternatives = 1;

            recognition.start();

            recognition.onresult = function (event) {
                let transcript = event.results[0][0].transcript;
                output.value = transcript;
                downloadBtn.disabled = false;
            };

            recognition.onerror = function (event) {
                status.textContent = 'Error: ' + event.error;
            };

            recognition.onend = function () {
                startBtn.disabled = false;
                stopBtn.disabled = true;
                clearBtn.disabled = false;
                downloadBtn.disabled = false;
            };

            startBtn.disabled = true;
            stopBtn.disabled = false;
            clearBtn.disabled = true;
            downloadBtn.disabled = true;
        }

        function stopRecording() {
            recognition.stop();
        }

        function clearText() {
            output.value = '';
            downloadBtn.disabled = true;
        }

       function downloadText() {
    let text = output.value;
    let blob = new Blob([text], { type: 'text/plain' });
    let url = URL.createObjectURL(blob);
    let a = document.createElement('a');
    a.href = url;
    a.download = 'transcript.txt';
    document.body.appendChild(a);
    a.click();
    setTimeout(function () {
        URL.revokeObjectURL(url);
        document.body.removeChild(a);
    }, 0);
}
