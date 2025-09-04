package com.example.RealTime.controller;

import org.springframework.messaging.handler.annotation.MessageMapping;
import org.springframework.messaging.handler.annotation.Payload;
import org.springframework.messaging.handler.annotation.SendTo;
import org.springframework.stereotype.Controller;
import org.springframework.web.bind.annotation.CrossOrigin;

@CrossOrigin
@Controller
public class NotifiController {


    @MessageMapping("/sendMessage")
    @SendTo("/topic/message")
    public String setMessage(@Payload String message){
        System.out.println("message"+message);
        return message;
    }




}
