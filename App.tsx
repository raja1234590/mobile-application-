import React from 'react';
import { StatusBar } from 'expo-status-bar';
import { SimpleApp } from './src/components/SimpleApp';

export default function App() {
  return (
    <>
      <SimpleApp />
      <StatusBar style="auto" />
    </>
  );
}