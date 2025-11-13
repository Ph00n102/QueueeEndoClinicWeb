window.PlayAudioFile = (src) => {
    var audio = document.getElementById('player');
    if (audio != null) {
        var audioSource = document.getElementById('playerSource');
        if (audioSource != null) {
            audioSource.src = src;
            audio.load();
            audio.play();
        }
    }
}
window.audioHelper = {
    announceQueue3: function (queueNumber, patientName, department, spotPlace, rate, pitch, volume) {
        console.log('Announcing queue:', {
            queueNumber,
            patientName,
            department,
            spotPlace,
            rate,
            pitch,
            volume
        });
    
        let xxx;
        if (queueNumber < 10) {
            xxx = `${spotPlace}0${queueNumber}`;
        } else {
            xxx = `${spotPlace}${queueNumber}`;
        }
    
        // ฟังก์ชันแยกเฉพาะตัวเลขทีละตัว
        function formatQueueText(text) {
            let result = [];
            let currentLetters = '';
            
            for (let i = 0; i < text.length; i++) {
                const char = text[i];
                if (char >= '0' && char <= '9') {
                    if (currentLetters) {
                        result.push(currentLetters);
                        currentLetters = '';
                    }
                    result.push(char);
                } else {
                    currentLetters += char;
                }
            }
            if (currentLetters) result.push(currentLetters);
            return result.join(' ');
        }
    
        // สร้างข้อความสำหรับพูด (พูดซ้ำ 2 รอบต่อกัน)
        const formattedXXX = formatQueueText(xxx);
        const message = `ขอเชิญคิวที่ ${formattedXXX} ที่ห้อง ${department}`;
        const repeatedMessage = `${message} , ${message}`; // พูดซ้ำ 2 รอบต่อกัน
        
        console.log('Repeated message:', repeatedMessage);
        
        // ใช้ Web Speech API
        if ('speechSynthesis' in window) {
            // หยุดการพูดเดิมถ้ายังพูดไม่จบ
            window.speechSynthesis.cancel();
    
            const speech = new SpeechSynthesisUtterance(repeatedMessage);
            speech.lang = 'th-TH';
            
            // ตั้งค่าพารามิเตอร์
            speech.rate = rate || 0.7;
            speech.pitch = pitch || 1.0;
            speech.volume = volume || 1.0;
    
            // Event listeners สำหรับติดตามสถานะ
            speech.onstart = function() {
                console.log('Speech started (2 rounds)');
            };
    
            speech.onend = function() {
                console.log('Speech ended (2 rounds completed)');
            };
    
            speech.onerror = function(event) {
                console.error('Speech error:', event.error);
            };
    
            // เริ่มพูด (จะพูดต่อกัน 2 รอบในครั้งเดียว)
            window.speechSynthesis.speak(speech);
            
        } else {
            console.warn('Web Speech API not supported in this browser');
            console.log('Would announce:', repeatedMessage);
        }
        
        return true;
    },
    announceQueue2: function(queueNumber, patientName, department, spotPlace, rate, pitch, volume) {
        console.log('Announcing queue:', {
            queueNumber,
            patientName,
            department,
            spotPlace,
            rate,
            pitch,
            volume
        });
    
        let xxx;
        if (queueNumber < 10) {
            xxx = `${spotPlace}0${queueNumber}`;
        } else {
            xxx = `${spotPlace}${queueNumber}`;
        }
    
        // ฟังก์ชันแยกเฉพาะตัวเลขทีละตัว
        function formatQueueText(text) {
            let result = [];
            let currentLetters = ''; // เก็บตัวอักษรที่ติดกัน
            
            for (let i = 0; i < text.length; i++) {
                const char = text[i];
                
                // ถ้าเป็นตัวเลข
                if (char >= '0' && char <= '9') {
                    // ถ้ามีตัวอักษรค้างอยู่ ให้เพิ่มลงผลลัพธ์ก่อน
                    if (currentLetters) {
                        result.push(currentLetters);
                        currentLetters = '';
                    }
                    // เพิ่มตัวเลขทีละตัว
                    result.push(char);
                } 
                // ถ้าเป็นตัวอักษร
                else {
                    currentLetters += char;
                }
            }
            
            // เพิ่มตัวอักษรที่เหลือ (ถ้ามี)
            if (currentLetters) {
                result.push(currentLetters);
            }
            
            return result.join(' '); // คั่นด้วยช่องว่าง
        }
    
        // สร้างข้อความสำหรับพูด (พูดซ้ำ 2 รอบต่อกัน)
        const formattedXXX = formatQueueText(xxx);
        const message = `ขอเชิญคิวที่ ${queueNumber} ที่โต๊ะซักประวัติ ${spotPlace}`;
        const repeatedMessage = `${message} , ${message}`; // พูดซ้ำ 2 รอบต่อกัน
        
        console.log('Repeated message:', repeatedMessage);
        
        // ใช้ Web Speech API
        if ('speechSynthesis' in window) {
            // หยุดการพูดเดิมถ้ายังพูดไม่จบ
            window.speechSynthesis.cancel();
    
            const speech = new SpeechSynthesisUtterance(repeatedMessage);
            speech.lang = 'th-TH'; // ตั้งค่าเป็นภาษาไทย
            
            // ตั้งค่าพารามิเตอร์
            speech.rate = rate || 0.7;      // ความเร็ว (0.1 - 10)
            speech.pitch = pitch || 1.0;    // ระดับเสียง (0 - 2)
            speech.volume = volume || 1.0;  // ความดัง (0 - 1)
    
            // Event listeners สำหรับติดตามสถานะ
            speech.onstart = function() {
                console.log('Speech started (2 rounds)');
            };
    
            speech.onend = function() {
                console.log('Speech ended (2 rounds completed)');
            };
    
            speech.onerror = function(event) {
                console.error('Speech error:', event.error);
            };
    
            // เริ่มพูด (จะพูดต่อกัน 2 รอบในครั้งเดียว)
            window.speechSynthesis.speak(speech);
            
        } else {
            console.warn('Web Speech API not supported in this browser');
            console.log('Would announce:', repeatedMessage);
        }
        
        return true;
    },
    
    // หยุดการพูดทั้งหมด
    stopAllAnnouncements: function() {
        if ('speechSynthesis' in window) {
            window.speechSynthesis.cancel();
            console.log('All announcements stopped');
        }
    },
    
    // ตรวจสอบว่ากำลังพูดอยู่หรือไม่
    isSpeaking: function() {
        if ('speechSynthesis' in window) {
            return window.speechSynthesis.speaking;
        }
        return false;
    },
    
    // ตรวจสอบว่า browser รองรับ Web Speech API หรือไม่
    isSpeechSupported: function() {
        return 'speechSynthesis' in window;
    }
};