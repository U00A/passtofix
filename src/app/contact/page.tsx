'use client';

import { useState } from 'react';
import MobilePageHeader from '@/components/layout/MobilePageHeader';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Button } from '@/components/ui/button';
import { Mail, MapPin, Phone, Clock, Send, Loader2, CheckCircle2 } from 'lucide-react';

export default function ContactPage() {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    const formData = new FormData(e.currentTarget);
    const data = {
      name: formData.get('name'),
      email: formData.get('email'),
      subject: formData.get('subject'),
      message: formData.get('message'),
    };

    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data),
      });
      const result = await response.json();
      if (result.success) {
        setIsSuccess(true);
      }
    } catch (error) {
      console.error('Failed to send message:', error);
    } finally {
      setIsSubmitting(false);
    }
  };
  return (
    <div className="min-h-screen bg-zinc-50 dark:bg-zinc-950 pb-24">
      <MobilePageHeader title="Contact Support" showOnDesktop />
      
      <main className="container max-w-5xl px-4 pt-12 mx-auto">
        
        <div className="text-center mb-12">
          <h1 className="text-4xl md:text-5xl font-bold tracking-tight text-zinc-900 dark:text-white mb-4">
            Get in touch
          </h1>
          <p className="text-lg text-zinc-500 dark:text-zinc-400 max-w-2xl mx-auto">
            Have a question or need assistance? We're here to help. Fill out the form below or reach out to us directly.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          
          {/* Form Side */}
          <Card className="lg:col-span-2 border-zinc-200 dark:border-zinc-800 shadow-sm rounded-3xl overflow-hidden">
            <CardHeader className="bg-white dark:bg-zinc-900 px-6 pt-8 pb-4">
              <CardTitle className="text-2xl">Send us a message</CardTitle>
              <CardDescription>
                We usually respond within 24 hours.
              </CardDescription>
            </CardHeader>
            <CardContent className="bg-white dark:bg-zinc-900 px-6 pb-8">
              {isSuccess ? (
                <div className="flex flex-col items-center justify-center py-12 text-center space-y-4">
                  <div className="w-16 h-16 bg-green-100 dark:bg-green-900/30 rounded-full flex items-center justify-center text-green-600 dark:text-green-400 mb-2">
                    <CheckCircle2 className="w-8 h-8" />
                  </div>
                  <h3 className="text-2xl font-semibold text-zinc-900 dark:text-white">Message Sent!</h3>
                  <p className="text-zinc-500 dark:text-zinc-400 max-w-md">
                    Thank you for reaching out. We've received your message and will get back to you as soon as possible.
                  </p>
                  <Button 
                    variant="outline" 
                    className="mt-6 rounded-xl"
                    onClick={() => setIsSuccess(false)}
                  >
                    Send another message
                  </Button>
                </div>
              ) : (
                <form className="space-y-6" onSubmit={handleSubmit}>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="space-y-2">
                      <label htmlFor="name" className="text-sm font-medium text-zinc-700 dark:text-zinc-300">
                        Full Name
                      </label>
                      <Input id="name" name="name" required placeholder="John Doe" className="bg-zinc-50 dark:bg-zinc-950/50" />
                    </div>
                    <div className="space-y-2">
                      <label htmlFor="email" className="text-sm font-medium text-zinc-700 dark:text-zinc-300">
                        Email Address
                      </label>
                      <Input id="email" name="email" required type="email" placeholder="john@example.com" className="bg-zinc-50 dark:bg-zinc-950/50" />
                    </div>
                  </div>
                  
                  <div className="space-y-2">
                    <label htmlFor="subject" className="text-sm font-medium text-zinc-700 dark:text-zinc-300">
                      Subject
                    </label>
                    <Input id="subject" name="subject" required placeholder="How can we help you?" className="bg-zinc-50 dark:bg-zinc-950/50" />
                  </div>

                  <div className="space-y-2">
                    <label htmlFor="message" className="text-sm font-medium text-zinc-700 dark:text-zinc-300">
                      Message
                    </label>
                    <Textarea 
                      id="message" 
                      name="message"
                      required
                      placeholder="Provide as much detail as possible..." 
                      className="min-h-[150px] bg-zinc-50 dark:bg-zinc-950/50 resize-y" 
                    />
                  </div>

                  <Button className="w-full sm:w-auto px-8 rounded-xl h-12 text-base" size="lg" disabled={isSubmitting}>
                    {isSubmitting ? (
                      <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                    ) : (
                      <Send className="w-4 h-4 mr-2" />
                    )}
                    {isSubmitting ? 'Sending...' : 'Send Message'}
                  </Button>
                </form>
              )}
            </CardContent>
          </Card>

          {/* Info Side */}
          <div className="space-y-6">
            <Card className="border-zinc-200 dark:border-zinc-800 shadow-sm rounded-3xl bg-zinc-900 text-white border-none">
              <CardContent className="p-8">
                <h3 className="font-semibold text-xl mb-6 text-white">Contact Information</h3>
                
                <div className="space-y-6">
                  <div className="flex items-start gap-4">
                    <div className="p-3 bg-white/10 rounded-xl shrink-0 text-blue-400">
                      <Mail className="w-6 h-6" />
                    </div>
                    <div>
                      <p className="font-medium text-white">Email</p>
                      <p className="text-zinc-400 text-sm mt-1">support@passtofix.com</p>
                      <p className="text-zinc-400 text-sm">hello@passtofix.com</p>
                    </div>
                  </div>

                  <div className="flex items-start gap-4">
                    <div className="p-3 bg-white/10 rounded-xl shrink-0 text-green-400">
                      <Phone className="w-6 h-6" />
                    </div>
                    <div>
                      <p className="font-medium text-white">Phone</p>
                      <p className="text-zinc-400 text-sm mt-1">+1 (555) 123-4567</p>
                      <p className="text-zinc-400 text-sm">Mon-Fri from 9am to 6pm</p>
                    </div>
                  </div>

                  <div className="flex items-start gap-4">
                    <div className="p-3 bg-white/10 rounded-xl shrink-0 text-purple-400">
                      <MapPin className="w-6 h-6" />
                    </div>
                    <div>
                      <p className="font-medium text-white">Location</p>
                      <p className="text-zinc-400 text-sm mt-1">123 Innovation Drive</p>
                      <p className="text-zinc-400 text-sm">Tech District, SF 94103</p>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card className="border-zinc-200 dark:border-zinc-800 shadow-sm rounded-3xl">
              <CardContent className="p-6 flex items-center gap-4">
                <div className="p-3 bg-zinc-100 dark:bg-zinc-800 rounded-xl shrink-0 text-zinc-600 dark:text-zinc-400">
                  <Clock className="w-6 h-6" />
                </div>
                <div>
                  <p className="font-medium text-zinc-900 dark:text-white">Response Time</p>
                  <p className="text-sm text-zinc-500 dark:text-zinc-400 mt-0.5">We typically reply within 2-4 hours during business days.</p>
                </div>
              </CardContent>
            </Card>
          </div>

        </div>
      </main>
    </div>
  );
}
