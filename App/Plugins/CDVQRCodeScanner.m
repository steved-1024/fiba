/*
 Licensed to the Apache Software Foundation (ASF) under one
 or more contributor license agreements.  See the NOTICE file
 distributed with this work for additional information
 regarding copyright ownership.  The ASF licenses this file
 to you under the Apache License, Version 2.0 (the
 "License"); you may not use this file except in compliance
 with the License.  You may obtain a copy of the License at

 http://www.apache.org/licenses/LICENSE-2.0

 Unless required by applicable law or agreed to in writing,
 software distributed under the License is distributed on an
 "AS IS" BASIS, WITHOUT WARRANTIES OR CONDITIONS OF ANY
 KIND, either express or implied.  See the License for the
 specific language governing permissions and limitations
 under the License.
*/

#import "CDVQRCodeScanner.h"
#import <Cordova/CDVPluginResult.h>
#import <Photos/Photos.h>

@implementation CDVQRCodeScanner

- (void)scanQrCode:(CDVInvokedUrlCommand*)command {
    self.callbackId = command.callbackId;
    
    // 检查相机权限
    AVAuthorizationStatus status = [AVCaptureDevice authorizationStatusForMediaType:AVMediaTypeVideo];
    
    if (status == AVAuthorizationStatusAuthorized) {
        [self startScanning];
    } else if (status == AVAuthorizationStatusNotDetermined) {
        [AVCaptureDevice requestAccessForMediaType:AVMediaTypeVideo completionHandler:^(BOOL granted) {
            dispatch_async(dispatch_get_main_queue(), ^{
                if (granted) {
                    [self startScanning];
                } else {
                    [self sendError:@"Camera permission denied"];
                }
            });
        }];
    } else {
        [self sendError:@"Camera permission denied"];
    }
}

- (void)startScanning {
    dispatch_async(dispatch_get_main_queue(), ^{
        // 创建扫描会话
        self.captureSession = [[AVCaptureSession alloc] init];
        
        // 获取摄像头设备
        AVCaptureDevice *videoCaptureDevice = [AVCaptureDevice defaultDeviceWithMediaType:AVMediaTypeVideo];
        
        if (!videoCaptureDevice) {
            [self sendError:@"Camera not available"];
            return;
        }
        
        NSError *error = nil;
        AVCaptureDeviceInput *videoInput = [AVCaptureDeviceInput deviceInputWithDevice:videoCaptureDevice error:&error];
        
        if (error || !videoInput) {
            [self sendError:@"Failed to access camera"];
            return;
        }
        
        if ([self.captureSession canAddInput:videoInput]) {
            [self.captureSession addInput:videoInput];
        } else {
            [self sendError:@"Could not add video input"];
            return;
        }
        
        // 设置元数据输出
        AVCaptureMetadataOutput *metadataOutput = [[AVCaptureMetadataOutput alloc] init];
        
        if ([self.captureSession canAddOutput:metadataOutput]) {
            [self.captureSession addOutput:metadataOutput];
            
            [metadataOutput setMetadataObjectsDelegate:self queue:dispatch_get_main_queue()];
            [metadataOutput setMetadataObjectTypes:@[AVMetadataObjectTypeQRCode]];
        } else {
            [self sendError:@"Could not add metadata output"];
            return;
        }
        
        // 创建预览层
        self.previewLayer = [AVCaptureVideoPreviewLayer layerWithSession:self.captureSession];
        self.previewLayer.videoGravity = AVLayerVideoGravityResizeAspectFill;
        
        // 创建扫描视图
        UIViewController *rootViewController = [UIApplication sharedApplication].keyWindow.rootViewController;
        self.scannerView = [[UIView alloc] initWithFrame:rootViewController.view.bounds];
        self.scannerView.backgroundColor = [UIColor blackColor];
        
        self.previewLayer.frame = self.scannerView.bounds;
        self.previewLayer.backgroundColor = [[UIColor blackColor] colorWithAlphaComponent:0.2].CGColor;
        [self.scannerView.layer addSublayer:self.previewLayer];
        
        // 添加Logo
        [self addLogoView];
        
        // 添加扫描框
        [self addScanFrame];
        
        // 添加底部按钮
        [self addBottomButtons];
        
        // 添加到主视图
        [rootViewController.view addSubview:self.scannerView];
        
        // 开始扫描
        [self.captureSession startRunning];
    });
}

- (void)addLogoView {
    CGFloat screenWidth = self.scannerView.bounds.size.width;
    CGFloat logoSize = 150.0;
    CGFloat topMargin = 100.0;
    
    // 添加Logo图片
    UIImageView *logoImageView = [[UIImageView alloc] initWithFrame:CGRectMake((screenWidth - logoSize) / 2, topMargin, logoSize, logoSize)];
    logoImageView.contentMode = UIViewContentModeScaleAspectFit;
    logoImageView.image = [UIImage imageNamed:@"SplashIcon"];
    [self.scannerView addSubview:logoImageView];
}

- (void)addScanFrame {
    // 添加扫描框
    CGFloat scanSize = 250.0;
    CGFloat screenWidth = self.scannerView.bounds.size.width;
    CGFloat screenHeight = self.scannerView.bounds.size.height;
    CGFloat x = (screenWidth - scanSize) / 2;
    CGFloat y = (screenHeight - scanSize) / 2;
    
    UIView *scanFrame = [[UIView alloc] initWithFrame:CGRectMake(x, y, scanSize, scanSize)];
    scanFrame.layer.borderColor = [UIColor greenColor].CGColor;
    scanFrame.layer.borderWidth = 2.0;
    [self.scannerView addSubview:scanFrame];
    
    // 添加四个角的标识
    CGFloat cornerLength = 20.0;
    CGFloat cornerWidth = 3.0;
    
    // 左上角
    UIView *topLeftH = [[UIView alloc] initWithFrame:CGRectMake(x, y, cornerLength, cornerWidth)];
    topLeftH.backgroundColor = [UIColor greenColor];
    [self.scannerView addSubview:topLeftH];
    
    UIView *topLeftV = [[UIView alloc] initWithFrame:CGRectMake(x, y, cornerWidth, cornerLength)];
    topLeftV.backgroundColor = [UIColor greenColor];
    [self.scannerView addSubview:topLeftV];
    
    // 右上角
    UIView *topRightH = [[UIView alloc] initWithFrame:CGRectMake(x + scanSize - cornerLength, y, cornerLength, cornerWidth)];
    topRightH.backgroundColor = [UIColor greenColor];
    [self.scannerView addSubview:topRightH];
    
    UIView *topRightV = [[UIView alloc] initWithFrame:CGRectMake(x + scanSize - cornerWidth, y, cornerWidth, cornerLength)];
    topRightV.backgroundColor = [UIColor greenColor];
    [self.scannerView addSubview:topRightV];
    
    // 左下角
    UIView *bottomLeftH = [[UIView alloc] initWithFrame:CGRectMake(x, y + scanSize - cornerWidth, cornerLength, cornerWidth)];
    bottomLeftH.backgroundColor = [UIColor greenColor];
    [self.scannerView addSubview:bottomLeftH];
    
    UIView *bottomLeftV = [[UIView alloc] initWithFrame:CGRectMake(x, y + scanSize - cornerLength, cornerWidth, cornerLength)];
    bottomLeftV.backgroundColor = [UIColor greenColor];
    [self.scannerView addSubview:bottomLeftV];
    
    // 右下角
    UIView *bottomRightH = [[UIView alloc] initWithFrame:CGRectMake(x + scanSize - cornerLength, y + scanSize - cornerWidth, cornerLength, cornerWidth)];
    bottomRightH.backgroundColor = [UIColor greenColor];
    [self.scannerView addSubview:bottomRightH];
    
    UIView *bottomRightV = [[UIView alloc] initWithFrame:CGRectMake(x + scanSize - cornerWidth, y + scanSize - cornerLength, cornerWidth, cornerLength)];
    bottomRightV.backgroundColor = [UIColor greenColor];
    [self.scannerView addSubview:bottomRightV];
    
    // 添加第一行提示文字：扫一扫
    UILabel *tipLabel1 = [[UILabel alloc] initWithFrame:CGRectMake(0, y + scanSize + 30, screenWidth, 30)];
    tipLabel1.text = @"扫一扫";
    tipLabel1.textColor = [UIColor whiteColor];
    tipLabel1.textAlignment = NSTextAlignmentCenter;
    tipLabel1.font = [UIFont boldSystemFontOfSize:20];
    [self.scannerView addSubview:tipLabel1];
    
    // 添加第二行提示文字：将注册二维码放入框内即可
    CGFloat label2Y = y + scanSize + 65;
    NSMutableAttributedString *attributedString = [[NSMutableAttributedString alloc] initWithString:@"将注册二维码放入框内即可"];
    
    // 设置整体为白色
    [attributedString addAttribute:NSForegroundColorAttributeName
                             value:[UIColor whiteColor]
                             range:NSMakeRange(0, attributedString.length)];
    
    // 设置"注册二维码"为红色
    NSRange redRange = [attributedString.string rangeOfString:@"注册二维码"];
    if (redRange.location != NSNotFound) {
        [attributedString addAttribute:NSForegroundColorAttributeName
                                 value:[UIColor redColor]
                                 range:redRange];
    }
    
    UILabel *tipLabel2 = [[UILabel alloc] initWithFrame:CGRectMake(0, label2Y, screenWidth, 25)];
    tipLabel2.attributedText = attributedString;
    tipLabel2.textAlignment = NSTextAlignmentCenter;
    tipLabel2.font = [UIFont systemFontOfSize:15];
    [self.scannerView addSubview:tipLabel2];
}

- (void)addBottomButtons {
    CGFloat buttonWidth = 120;
    CGFloat buttonHeight = 44;
    CGFloat screenWidth = self.scannerView.bounds.size.width;
    CGFloat buttonSpacing = 30;
    CGFloat totalWidth = buttonWidth * 2 + buttonSpacing;
    CGFloat startX = (screenWidth - totalWidth) / 2;
    CGFloat buttonY = self.scannerView.bounds.size.height - 100;
    
    // 返回按钮
    UIButton *backButton = [UIButton buttonWithType:UIButtonTypeCustom];
    backButton.frame = CGRectMake(startX, buttonY, buttonWidth, buttonHeight);
    [backButton setTitle:@"返回" forState:UIControlStateNormal];
    [backButton setTitleColor:[UIColor whiteColor] forState:UIControlStateNormal];
    backButton.titleLabel.font = [UIFont systemFontOfSize:16];
    backButton.backgroundColor = [UIColor clearColor];
    backButton.layer.cornerRadius = 22;
    backButton.layer.borderWidth = 1.5;
    backButton.layer.borderColor = [UIColor whiteColor].CGColor;
    [backButton addTarget:self action:@selector(cancelScanning) forControlEvents:UIControlEventTouchUpInside];
    [self.scannerView addSubview:backButton];
    
    // 相册按钮
    UIButton *albumButton = [UIButton buttonWithType:UIButtonTypeCustom];
    albumButton.frame = CGRectMake(startX + buttonWidth + buttonSpacing, buttonY, buttonWidth, buttonHeight);
    [albumButton setTitle:@"相册" forState:UIControlStateNormal];
    [albumButton setTitleColor:[UIColor whiteColor] forState:UIControlStateNormal];
    albumButton.titleLabel.font = [UIFont systemFontOfSize:16];
    albumButton.backgroundColor = [UIColor clearColor];
    albumButton.layer.cornerRadius = 22;
    albumButton.layer.borderWidth = 1.5;
    albumButton.layer.borderColor = [UIColor whiteColor].CGColor;
    [albumButton addTarget:self action:@selector(openPhotoAlbum) forControlEvents:UIControlEventTouchUpInside];
    [self.scannerView addSubview:albumButton];
}

- (void)cancelScanning {
    [self stopScanning];
    [self sendError:@"User cancelled"];
}

- (void)stopScanning {
    dispatch_async(dispatch_get_main_queue(), ^{
        if (self.captureSession && [self.captureSession isRunning]) {
            [self.captureSession stopRunning];
        }
        
        if (self.scannerView) {
            [self.scannerView removeFromSuperview];
            self.scannerView = nil;
        }
        
        self.captureSession = nil;
        self.previewLayer = nil;
    });
}

#pragma mark - AVCaptureMetadataOutputObjectsDelegate

- (void)captureOutput:(AVCaptureOutput *)output
didOutputMetadataObjects:(NSArray<__kindof AVMetadataObject *> *)metadataObjects
       fromConnection:(AVCaptureConnection *)connection {
    
    if (metadataObjects.count > 0) {
        AVMetadataMachineReadableCodeObject *metadataObj = metadataObjects.firstObject;
        
        if ([metadataObj.type isEqualToString:AVMetadataObjectTypeQRCode]) {
            NSString *qrCode = metadataObj.stringValue;
            
            // 停止扫描
            [self stopScanning];
            
            // 返回结果
            [self sendSuccess:qrCode];
        }
    }
}

#pragma mark - Helper Methods

- (void)sendSuccess:(NSString *)qrCode {
    if (self.callbackId) {
        CDVPluginResult *pluginResult = [CDVPluginResult resultWithStatus:CDVCommandStatus_OK
                                                          messageAsString:qrCode];
        [self.commandDelegate sendPluginResult:pluginResult callbackId:self.callbackId];
        self.callbackId = nil;
    }
}

- (void)sendError:(NSString *)errorMessage {
    if (self.callbackId) {
        CDVPluginResult *pluginResult = [CDVPluginResult resultWithStatus:CDVCommandStatus_ERROR
                                                          messageAsString:errorMessage];
        [self.commandDelegate sendPluginResult:pluginResult callbackId:self.callbackId];
        self.callbackId = nil;
    }
}

#pragma mark - Photo Album Methods

- (void)openPhotoAlbum {
    // 检查相册权限
    PHAuthorizationStatus status = [PHPhotoLibrary authorizationStatus];
    
    if (status == PHAuthorizationStatusAuthorized || status == PHAuthorizationStatusLimited) {
        [self showImagePicker];
    } else if (status == PHAuthorizationStatusNotDetermined) {
        [PHPhotoLibrary requestAuthorization:^(PHAuthorizationStatus newStatus) {
            dispatch_async(dispatch_get_main_queue(), ^{
                if (newStatus == PHAuthorizationStatusAuthorized || newStatus == PHAuthorizationStatusLimited) {
                    [self showImagePicker];
                } else {
                    [self showPermissionAlert];
                }
            });
        }];
    } else {
        [self showPermissionAlert];
    }
}

- (void)showImagePicker {
    UIImagePickerController *picker = [[UIImagePickerController alloc] init];
    picker.delegate = self;
    picker.sourceType = UIImagePickerControllerSourceTypePhotoLibrary;
    
    UIViewController *rootViewController = [UIApplication sharedApplication].keyWindow.rootViewController;
    [rootViewController presentViewController:picker animated:YES completion:nil];
}

- (void)showPermissionAlert {
    UIAlertController *alert = [UIAlertController alertControllerWithTitle:@"需要相册权限"
                                                                   message:@"请在设置中允许访问相册"
                                                            preferredStyle:UIAlertControllerStyleAlert];
    
    [alert addAction:[UIAlertAction actionWithTitle:@"取消"
                                             style:UIAlertActionStyleCancel
                                           handler:nil]];
    
    [alert addAction:[UIAlertAction actionWithTitle:@"去设置"
                                             style:UIAlertActionStyleDefault
                                           handler:^(UIAlertAction * _Nonnull action) {
        NSURL *settingsURL = [NSURL URLWithString:UIApplicationOpenSettingsURLString];
        if ([[UIApplication sharedApplication] canOpenURL:settingsURL]) {
            [[UIApplication sharedApplication] openURL:settingsURL options:@{} completionHandler:nil];
        }
    }]];
    
    UIViewController *rootViewController = [UIApplication sharedApplication].keyWindow.rootViewController;
    [rootViewController presentViewController:alert animated:YES completion:nil];
}

#pragma mark - UIImagePickerControllerDelegate

- (void)imagePickerController:(UIImagePickerController *)picker didFinishPickingMediaWithInfo:(NSDictionary<UIImagePickerControllerInfoKey,id> *)info {
    [picker dismissViewControllerAnimated:YES completion:nil];
    
    UIImage *image = info[UIImagePickerControllerOriginalImage];
    if (image) {
        [self detectQRCodeInImage:image];
    }
}

- (void)imagePickerControllerDidCancel:(UIImagePickerController *)picker {
    [picker dismissViewControllerAnimated:YES completion:nil];
}

- (void)detectQRCodeInImage:(UIImage *)image {
    CIContext *context = [CIContext context];
    CIDetector *detector = [CIDetector detectorOfType:CIDetectorTypeQRCode
                                              context:context
                                              options:@{CIDetectorAccuracy: CIDetectorAccuracyHigh}];
    
    CIImage *ciImage = [CIImage imageWithCGImage:image.CGImage];
    NSArray *features = [detector featuresInImage:ciImage];
    
    if (features.count > 0) {
        CIQRCodeFeature *feature = features.firstObject;
        NSString *qrCode = feature.messageString;
        
        // 停止扫描
        [self stopScanning];
        
        // 返回结果
        [self sendSuccess:qrCode];
    } else {
        UIAlertController *alert = [UIAlertController alertControllerWithTitle:@"识别失败"
                                                                       message:@"未在图片中识别到二维码"
                                                                preferredStyle:UIAlertControllerStyleAlert];
        [alert addAction:[UIAlertAction actionWithTitle:@"确定"
                                                 style:UIAlertActionStyleDefault
                                               handler:nil]];
        
        UIViewController *rootViewController = [UIApplication sharedApplication].keyWindow.rootViewController;
        [rootViewController presentViewController:alert animated:YES completion:nil];
    }
}

@end

