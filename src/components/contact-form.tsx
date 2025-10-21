'use client';

import { Button } from '@/components/ui/button';
import { Send } from 'lucide-react';
import React from 'react';

export default function ContactForm() {
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // In a real application, you would send the form data to your backend
    console.log('Form submitted');
    alert('Thank you for your message! We will get back to you soon.');
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      <div>
        <label htmlFor="name" className="block text-sm font-medium text-text-secondary mb-1">Name</label>
        <input
          type="text"
          id="name"
          name="name"
          required
          className="w-full px-4 py-2 border border-border dark:border-border rounded-md focus:ring-primary focus:border-primary bg-background-card text-text-primary"
        />
      </div>
      
      <div>
        <label htmlFor="email" className="block text-sm font-medium text-text-secondary mb-1">Email</label>
        <input
          type="email"
          id="email"
          name="email"
          required
          className="w-full px-4 py-2 border border-border dark:border-border rounded-md focus:ring-primary focus:border-primary bg-background-card text-text-primary"
        />
      </div>
      
      <div>
        <label htmlFor="message" className="block text-sm font-medium text-text-secondary mb-1">Message</label>
        <textarea
          id="message"
          name="message"
          required
          rows={5}
          className="w-full px-4 py-2 border border-border dark:border-border rounded-md focus:ring-primary focus:border-primary bg-background-card text-text-primary"
        ></textarea>
      </div>
      
      <div>
        <Button 
          type="submit" 
          className="w-full py-3 bg-primary hover:bg-primary-dark text-white flex items-center justify-center"
        >
          <Send className="mr-2 h-4 w-4" /> Send Message
        </Button>
      </div>
    </form>
  );
}