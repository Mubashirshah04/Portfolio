import React from "react";
import { Metadata } from "next";
import AppForm from "../AppForm";

export const metadata: Metadata = {
  title: "Add New Application - Shah Insights Admin Dashboard",
  robots: {
    index: false,
    follow: false,
  }
};

export default function AddNewAppPage() {
  return <AppForm isEditMode={false} />;
}
