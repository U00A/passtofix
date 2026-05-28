import React, { useState } from 'react';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Label } from '@/components/ui/label';
import { Trash2, Plus, ExternalLink, Image as ImageIcon } from 'lucide-react';
import { toast } from 'sonner';

interface PortfolioItem {
  id: string;
  title: string;
  description: string;
  imageUrl: string;
  link: string;
}

interface PortfolioManagerProps {
  profile: any;
}

export const PortfolioManager: React.FC<PortfolioManagerProps> = ({ profile }) => {
  const [items, setItems] = useState<PortfolioItem[]>(profile?.portfolioItems || []);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    imageUrl: '',
    link: ''
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleAdd = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.title || !formData.description) {
      toast.error('Title and description are required');
      return;
    }

    setIsSubmitting(true);
    try {
      const response = await fetch('/api/user/portfolio', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
      });

      if (!response.ok) throw new Error('Failed to add portfolio item');
      
      const newItem = await response.json();
      setItems([...items, newItem]);
      setFormData({ title: '', description: '', imageUrl: '', link: '' });
      toast.success('Portfolio item added successfully');
    } catch (error) {
      console.error('Error adding portfolio item:', error);
      toast.error('Failed to add portfolio item');
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleDelete = async (id: string) => {
    try {
      const response = await fetch(`/api/user/portfolio?id=${id}`, {
        method: 'DELETE',
      });

      if (!response.ok) throw new Error('Failed to delete portfolio item');

      setItems(items.filter(item => item.id !== id));
      toast.success('Portfolio item deleted');
    } catch (error) {
      console.error('Error deleting portfolio item:', error);
      toast.error('Failed to delete portfolio item');
    }
  };

  return (
    <div className="space-y-8">
      <div>
        <h2 className="text-2xl font-bold tracking-tight">Portfolio Manager</h2>
        <p className="text-muted-foreground">Manage your portfolio projects to showcase your expertise.</p>
      </div>

      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {items.map((item) => (
          <Card key={item.id} className="overflow-hidden flex flex-col group transition-all hover:shadow-lg hover:border-primary/50">
            {item.imageUrl ? (
              <div className="relative aspect-video w-full overflow-hidden bg-muted">
                <img 
                  src={item.imageUrl} 
                  alt={item.title} 
                  className="object-cover w-full h-full transition-transform group-hover:scale-105"
                  onError={(e) => {
                    (e.target as HTMLImageElement).src = 'https://placehold.co/600x400?text=No+Image';
                  }}
                />
              </div>
            ) : (
              <div className="relative aspect-video w-full flex items-center justify-center bg-muted/50 border-b">
                <ImageIcon className="w-10 h-10 text-muted-foreground/50" />
              </div>
            )}
            <CardHeader className="flex-none p-4 pb-2">
              <CardTitle className="line-clamp-1">{item.title}</CardTitle>
            </CardHeader>
            <CardContent className="flex-1 p-4 pt-0">
              <p className="text-sm text-muted-foreground line-clamp-3">{item.description}</p>
            </CardContent>
            <CardFooter className="flex items-center justify-between p-4 pt-0 bg-background/50 backdrop-blur-sm">
              {item.link ? (
                <Button variant="ghost" size="sm" asChild className="hover:bg-primary/10 hover:text-primary">
                  <a href={item.link} target="_blank" rel="noopener noreferrer">
                    <ExternalLink className="w-4 h-4 mr-2" />
                    Visit
                  </a>
                </Button>
              ) : (
                <div /> // Spacer
              )}
              <Button 
                variant="destructive" 
                size="icon" 
                onClick={() => handleDelete(item.id)}
                className="opacity-0 group-hover:opacity-100 transition-opacity"
              >
                <Trash2 className="w-4 h-4" />
              </Button>
            </CardFooter>
          </Card>
        ))}
      </div>

      <Card className="border-primary/20 shadow-sm">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Plus className="w-5 h-5 text-primary" />
            Add New Project
          </CardTitle>
          <CardDescription>
            Add a new item to your portfolio grid.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleAdd} className="space-y-4">
            <div className="grid gap-4 md:grid-cols-2">
              <div className="space-y-2">
                <Label htmlFor="title">Title *</Label>
                <Input 
                  id="title" 
                  name="title" 
                  value={formData.title} 
                  onChange={handleChange} 
                  placeholder="e.g. E-commerce Platform" 
                  required 
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="link">Project Link</Label>
                <Input 
                  id="link" 
                  name="link" 
                  value={formData.link} 
                  onChange={handleChange} 
                  placeholder="https://..." 
                  type="url"
                />
              </div>
            </div>
            
            <div className="space-y-2">
              <Label htmlFor="imageUrl">Image URL</Label>
              <Input 
                id="imageUrl" 
                name="imageUrl" 
                value={formData.imageUrl} 
                onChange={handleChange} 
                placeholder="https://..." 
                type="url"
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="description">Description *</Label>
              <Textarea 
                id="description" 
                name="description" 
                value={formData.description} 
                onChange={handleChange} 
                placeholder="Describe your project..." 
                required
                className="min-h-[100px]"
              />
            </div>

            <Button type="submit" disabled={isSubmitting} className="w-full md:w-auto">
              {isSubmitting ? 'Adding...' : 'Add to Portfolio'}
            </Button>
          </form>
        </CardContent>
      </Card>
    </div>
  );
};
