import React, { useEffect } from 'react';

// Correct default import
import Button from "@/components/ui/button";

import StudentForm from '../components/StudentForm';
import StudentDetails from '@/components/StudentDetails';
import socket from "../services/socket";

function DashBoard() {
  useEffect(() => {

    socket.on("connect", () => {
      console.log("Connected to server:", socket.id);
    });

    socket.on("connect_error", (error) => {
      console.log("Connection error:", error.message);
    });

    return () => {
      socket.off("connect");
      socket.off("connect_error");
    };

  }, []);

  return (
    <>
      <h4>Hi Students</h4>
      <h6>Dashboard</h6>
    </>
  );
}

export default DashBoard;
