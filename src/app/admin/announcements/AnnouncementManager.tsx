'use client';

import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { createAnnouncement, updateAnnouncement, deleteAnnouncement } from '@/lib/actions/admin';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger, DialogFooter } from '@/components/ui/dialog';
import { Badge } from '@/components/ui/badge';
import { Switch } from '@/components/ui/switch';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { format } from 'date-fns';
import { Plus, Trash2, Edit } from 'lucide-react';
import { toast } from 'sonner';

export default function AnnouncementManager({ initialAnnouncements }: { initialAnnouncements: any[] }) {
  const [announcements, setAnnouncements] = useState(initialAnnouncements);
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [formData, setFormData] = useState({
    title: '',
    content: '',
    type: 'info',
    active: true,
  });

  const resetForm = () => {
    setFormData({ title: '', content: '', type: 'info', active: true });
    setEditingId(null);
  };

  const handleOpenCreate = () => {
    resetForm();
    setIsDialogOpen(true);
  };

  const handleOpenEdit = (announcement: any) => {
    setFormData({
      title: announcement.title,
      content: announcement.content,
      type: announcement.type,
      active: announcement.active,
    });
    setEditingId(announcement.id);
    setIsDialogOpen(true);
  };

  const handleSubmit = async () => {
    try {
      if (editingId) {
        await updateAnnouncement(editingId, formData);
        toast.success('Announcement updated');
      } else {
        await createAnnouncement(formData);
        toast.success('Announcement created');
      }
      setIsDialogOpen(false);
      resetForm();
      // In a real app we'd refresh or the server action would revalidate
      // Here we just reload to get the latest from server
      window.location.reload();
    } catch (e) {
      toast.error('Failed to save announcement');
    }
  };

  const handleDelete = async (id: string) => {
    if (confirm('Are you sure you want to delete this announcement?')) {
      try {
        await deleteAnnouncement(id);
        toast.success('Announcement deleted');
        window.location.reload();
      } catch (e) {
        toast.error('Failed to delete announcement');
      }
    }
  };

  const handleToggleActive = async (id: string, currentStatus: boolean) => {
    try {
      await updateAnnouncement(id, { active: !currentStatus });
      toast.success('Status updated');
      window.location.reload();
    } catch (e) {
      toast.error('Failed to update status');
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex justify-end">
        <Button onClick={handleOpenCreate}>
          <Plus className="mr-2 h-4 w-4" /> New Announcement
        </Button>
      </div>

      <div className="grid gap-4">
        {announcements.length === 0 ? (
          <div className="text-center py-12 border rounded-lg bg-muted/20">
            <p className="text-muted-foreground">No announcements found. Create one to notify users.</p>
          </div>
        ) : (
          announcements.map((announcement) => (
            <div key={announcement.id} className="border rounded-lg p-4 flex flex-col md:flex-row md:items-center justify-between gap-4">
              <div className="space-y-1 flex-1">
                <div className="flex items-center gap-2">
                  <h3 className="font-semibold text-lg">{announcement.title}</h3>
                  <Badge variant={announcement.type === 'warning' ? 'destructive' : announcement.type === 'success' ? 'default' : 'secondary'}>
                    {announcement.type}
                  </Badge>
                  {!announcement.active && <Badge variant="outline">Inactive</Badge>}
                </div>
                <p className="text-sm text-muted-foreground">{announcement.content}</p>
                <p className="text-xs text-muted-foreground">
                  Created on {format(new Date(announcement.createdAt), 'PPP')}
                </p>
              </div>
              <div className="flex items-center gap-2">
                <div className="flex items-center space-x-2 mr-4">
                  <Switch 
                    checked={announcement.active} 
                    onCheckedChange={() => handleToggleActive(announcement.id, announcement.active)}
                  />
                  <Label className="text-xs">Active</Label>
                </div>
                <Button variant="ghost" size="icon" onClick={() => handleOpenEdit(announcement)}>
                  <Edit className="h-4 w-4 text-muted-foreground" />
                </Button>
                <Button variant="ghost" size="icon" onClick={() => handleDelete(announcement.id)}>
                  <Trash2 className="h-4 w-4 text-red-500" />
                </Button>
              </div>
            </div>
          ))
        )}
      </div>

      <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>{editingId ? 'Edit Announcement' : 'Create Announcement'}</DialogTitle>
          </DialogHeader>
          <div className="space-y-4 py-4">
            <div className="space-y-2">
              <Label>Title</Label>
              <Input 
                value={formData.title} 
                onChange={e => setFormData({...formData, title: e.target.value})} 
                placeholder="Announcement Title" 
              />
            </div>
            <div className="space-y-2">
              <Label>Content</Label>
              <Textarea 
                value={formData.content} 
                onChange={e => setFormData({...formData, content: e.target.value})} 
                placeholder="What do you want to announce?" 
              />
            </div>
            <div className="space-y-2">
              <Label>Type</Label>
              <Select value={formData.type} onValueChange={(val) => setFormData({...formData, type: val})}>
                <SelectTrigger>
                  <SelectValue placeholder="Select type" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="info">Info</SelectItem>
                  <SelectItem value="success">Success</SelectItem>
                  <SelectItem value="warning">Warning</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div className="flex items-center space-x-2 pt-2">
              <Switch 
                checked={formData.active} 
                onCheckedChange={checked => setFormData({...formData, active: checked})} 
              />
              <Label>Active immediately</Label>
            </div>
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => setIsDialogOpen(false)}>Cancel</Button>
            <Button onClick={handleSubmit}>Save</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}
