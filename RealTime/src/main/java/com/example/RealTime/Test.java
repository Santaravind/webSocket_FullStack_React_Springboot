package com.example.RealTime;

public class Test {
    public static void main(String arg[]){
        System.out.println("Sant");
        int myarr[]={2,3,4,3,3,2,3,4};
        int sum =getAdd(myarr);
        System.out.println(sum);
    }

    public static int getAdd(int arr[]){
        int s=0;
        for (int j : arr) {
            s = s + j;
        }
        return s;

    }
}
