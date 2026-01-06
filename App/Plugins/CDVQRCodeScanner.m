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
        [self.scannerView.layer addSublayer:self.previewLayer];
        
        // 添加扫描框
        [self addScanFrame];
        
        // 添加取消按钮
        [self addCancelButton];
        
        // 添加到主视图
        [rootViewController.view addSubview:self.scannerView];
        
        // 开始扫描
        [self.captureSession startRunning];
    });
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
    
    // 添加提示文字
    UILabel *tipLabel = [[UILabel alloc] initWithFrame:CGRectMake(0, y + scanSize + 20, screenWidth, 40)];
    tipLabel.text = @"请将二维码放入框内扫描";
    tipLabel.textColor = [UIColor whiteColor];
    tipLabel.textAlignment = NSTextAlignmentCenter;
    tipLabel.font = [UIFont systemFontOfSize:14];
    [self.scannerView addSubview:tipLabel];
}

- (void)addCancelButton {
    CGFloat buttonWidth = 80;
    CGFloat buttonHeight = 44;
    CGFloat screenWidth = self.scannerView.bounds.size.width;
    
    UIButton *cancelButton = [UIButton buttonWithType:UIButtonTypeSystem];
    cancelButton.frame = CGRectMake((screenWidth - buttonWidth) / 2, 
                                   self.scannerView.bounds.size.height - 100, 
                                   buttonWidth, 
                                   buttonHeight);
    [cancelButton setTitle:@"取消" forState:UIControlStateNormal];
    [cancelButton setTitleColor:[UIColor whiteColor] forState:UIControlStateNormal];
    cancelButton.backgroundColor = [[UIColor whiteColor] colorWithAlphaComponent:0.3];
    cancelButton.layer.cornerRadius = 5;
    [cancelButton addTarget:self action:@selector(cancelScanning) forControlEvents:UIControlEventTouchUpInside];
    
    [self.scannerView addSubview:cancelButton];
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

@end

