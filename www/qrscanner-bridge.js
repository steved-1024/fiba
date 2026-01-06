/**
 * QR Scanner Bridge - 连接Web端和原生扫码插件
 */

(function() {
    console.log('QR Scanner Bridge loading...');
    
    // 立即定义一个临时的 scanQrCode 函数
    window.scanQrCode = function() {
        console.log('scanQrCode called, checking cordova status...');
        
        // 检查 Cordova 是否可用
        if (typeof cordova === 'undefined' || !cordova.exec) {
            console.error('Cordova is not available yet');
            alert('正在初始化，请稍后再试');
            return;
        }
        
        // 检查 getQrcode 回调是否存在
        if (typeof window.getQrcode !== 'function') {
            console.error('window.getQrcode is not defined');
            return;
        }
        
        console.log('Calling cordova.exec for QR scanner...');
        
        // 调用原生扫码插件
        cordova.exec(
            function(qrcodeUrl) {
                // 扫码成功回调
                console.log('QR Code scanned successfully:', qrcodeUrl);
                window.getQrcode(qrcodeUrl);
            },
            function(error) {
                // 扫码失败回调
                console.error('QR Code scan failed:', error);
                if (error !== 'User cancelled') {
                    alert('扫码失败：' + error);
                }
            },
            'CDVQRCodeScanner',  // 插件类名
            'scanQrCode',        // 方法名
            []                   // 参数
        );
    };
    
    console.log('QR Scanner Bridge initialized (window.scanQrCode defined)');
    
    // 监听 deviceready 事件，确认 Cordova 已就绪
    document.addEventListener('deviceready', function() {
        console.log('Cordova deviceready fired, QR Scanner is ready to use');
    }, false);
})();

