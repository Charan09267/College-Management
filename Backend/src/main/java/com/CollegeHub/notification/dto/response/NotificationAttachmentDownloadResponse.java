package com.CollegeHub.notification.dto.response;


import lombok.Builder;
import lombok.Getter;

@Getter
@Builder
public class NotificationAttachmentDownloadResponse {

    private String fileName;

    private String contentType;

    private byte[] fileContent;
}

