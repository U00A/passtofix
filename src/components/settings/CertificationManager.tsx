"use client";

import React, { useState } from "react";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Trash2, Plus, ExternalLink, Award } from "lucide-react";
import { toast } from "sonner";

interface Certification {
  id?: string;
  _id?: string;
  name: string;
  issuingOrganization: string;
  issueDate: string;
  url?: string;
}

interface CertificationManagerProps {
  profile: any;
}

export function CertificationManager({ profile }: CertificationManagerProps) {
  const [certifications, setCertifications] = useState<Certification[]>(profile?.certifications || []);
  const [isAdding, setIsAdding] = useState(false);
  const [loading, setLoading] = useState(false);

  const [formData, setFormData] = useState({
    name: "",
    issuingOrganization: "",
    issueDate: "",
    url: "",
  });

  const handleAdd = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.issuingOrganization) {
      toast.error("Please fill in required fields");
      return;
    }
    
    setLoading(true);
    try {
      const response = await fetch('/api/user/certifications', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
      });
      
      if (!response.ok) throw new Error("Failed to add certification");
      
      const newCert = await response.json();
      setCertifications([...certifications, newCert]);
      setFormData({ name: "", issuingOrganization: "", issueDate: "", url: "" });
      setIsAdding(false);
      toast.success("Certification added successfully");
    } catch (error) {
      toast.error("Failed to add certification");
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (certId: string) => {
    try {
      const response = await fetch(`/api/user/certifications?id=${certId}`, {
        method: 'DELETE',
      });
      
      if (!response.ok) throw new Error("Failed to delete certification");
      
      setCertifications(certifications.filter(c => (c.id || c._id) !== certId));
      toast.success("Certification removed");
    } catch (error) {
      toast.error("Failed to remove certification");
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h3 className="text-xl font-semibold flex items-center gap-2">
            <Award className="w-5 h-5 text-primary" />
            Certifications
          </h3>
          <p className="text-sm text-muted-foreground mt-1">Manage your professional certifications and licenses.</p>
        </div>
        <Button onClick={() => setIsAdding(!isAdding)} variant={isAdding ? "outline" : "default"}>
          {isAdding ? "Cancel" : (
            <>
              <Plus className="w-4 h-4 mr-2" />
              Add New
            </>
          )}
        </Button>
      </div>

      {isAdding && (
        <Card className="border-primary/50 shadow-md dark:bg-card/50 backdrop-blur-sm">
          <CardHeader>
            <CardTitle className="text-lg">Add New Certification</CardTitle>
            <CardDescription>Enter the details of your certification below.</CardDescription>
          </CardHeader>
          <form onSubmit={handleAdd}>
            <CardContent className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="name">Certification Name <span className="text-destructive">*</span></Label>
                  <Input 
                    id="name" 
                    placeholder="e.g. AWS Certified Solutions Architect" 
                    value={formData.name}
                    onChange={(e) => setFormData({...formData, name: e.target.value})}
                    required
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="org">Issuing Organization <span className="text-destructive">*</span></Label>
                  <Input 
                    id="org" 
                    placeholder="e.g. Amazon Web Services" 
                    value={formData.issuingOrganization}
                    onChange={(e) => setFormData({...formData, issuingOrganization: e.target.value})}
                    required
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="date">Issue Date</Label>
                  <Input 
                    id="date" 
                    type="month" 
                    value={formData.issueDate}
                    onChange={(e) => setFormData({...formData, issueDate: e.target.value})}
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="url">Credential URL</Label>
                  <Input 
                    id="url" 
                    type="url" 
                    placeholder="https://..." 
                    value={formData.url}
                    onChange={(e) => setFormData({...formData, url: e.target.value})}
                  />
                </div>
              </div>
            </CardContent>
            <CardFooter className="flex justify-end gap-3 pt-2 pb-6 px-6">
              <Button type="button" variant="ghost" onClick={() => setIsAdding(false)}>Cancel</Button>
              <Button type="submit" disabled={loading} className="min-w-[140px]">
                {loading ? "Adding..." : "Save Certification"}
              </Button>
            </CardFooter>
          </form>
        </Card>
      )}

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {certifications.length === 0 && !isAdding ? (
          <div className="col-span-full py-16 text-center border rounded-xl border-dashed bg-muted/10 transition-colors hover:bg-muted/30">
            <div className="inline-flex items-center justify-center w-12 h-12 rounded-full bg-primary/10 mb-4">
              <Award className="w-6 h-6 text-primary" />
            </div>
            <h4 className="text-lg font-medium mb-1">No certifications yet</h4>
            <p className="text-muted-foreground text-sm max-w-sm mx-auto mb-4">
              Showcase your expertise by adding your professional certifications.
            </p>
            <Button onClick={() => setIsAdding(true)}>
              <Plus className="w-4 h-4 mr-2" /> Add Certification
            </Button>
          </div>
        ) : (
          certifications.map((cert, index) => {
            const certId = cert.id || cert._id;
            return (
              <Card key={certId || index} className="group relative overflow-hidden transition-all duration-300 hover:shadow-lg hover:border-primary/40 dark:bg-card/60 backdrop-blur-sm">
                <div className="absolute top-0 left-0 w-1 h-full bg-primary/20 group-hover:bg-primary transition-colors" />
                <CardHeader className="pb-3 pl-6">
                  <CardTitle className="text-base sm:text-lg flex justify-between items-start pr-6 leading-tight">
                    <span className="font-semibold line-clamp-2">{cert.name}</span>
                  </CardTitle>
                  <CardDescription className="font-medium text-foreground/80 mt-1">
                    {cert.issuingOrganization}
                  </CardDescription>
                </CardHeader>
                <CardContent className="pb-5 pl-6">
                  <div className="flex flex-col gap-2 text-sm text-muted-foreground">
                    {cert.issueDate && (
                      <span className="flex items-center gap-2">
                        <span className="inline-block w-1.5 h-1.5 rounded-full bg-muted-foreground/40" />
                        Issued: {cert.issueDate}
                      </span>
                    )}
                    {cert.url && (
                      <a 
                        href={cert.url} 
                        target="_blank" 
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 text-primary hover:text-primary/80 transition-colors font-medium w-fit mt-1"
                      >
                        View Credential <ExternalLink className="w-3.5 h-3.5" />
                      </a>
                    )}
                  </div>
                </CardContent>
                
                {certId && (
                  <Button 
                    variant="destructive" 
                    size="icon" 
                    className="absolute top-3 right-3 opacity-0 group-hover:opacity-100 transition-all duration-200 h-8 w-8 rounded-full shadow-sm scale-90 group-hover:scale-100"
                    onClick={() => handleDelete(certId)}
                  >
                    <Trash2 className="w-4 h-4" />
                    <span className="sr-only">Delete</span>
                  </Button>
                )}
              </Card>
            );
          })
        )}
      </div>
    </div>
  );
}
