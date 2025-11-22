import { useState } from 'react';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { Checkbox } from '@/components/ui/checkbox';
import { Upload, FileText } from 'lucide-react';
import { toast } from 'sonner';

interface AddBillModalProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

const categories = ['Internet', 'Phone', 'Streaming', 'Software', 'Gym', 'Insurance', 'Utilities', 'Other'];

const AddBillModal = ({ open, onOpenChange }: AddBillModalProps) => {
  const [uploadedFile, setUploadedFile] = useState<File | null>(null);
  const [parsedData, setParsedData] = useState({
    provider: 'Rogers Internet',
    amount: '79.99',
    isPromo: true,
  });

  const handleFileUpload = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      setUploadedFile(file);
      // Simulate OCR parsing
      const mockProviders = ['Rogers Internet', 'Bell Mobile', 'Netflix', 'Spotify'];
      const randomProvider = mockProviders[Math.floor(Math.random() * mockProviders.length)];
      const randomAmount = (Math.random() * 100 + 20).toFixed(2);
      
      setParsedData({
        provider: randomProvider,
        amount: randomAmount,
        isPromo: Math.random() > 0.5,
      });

      toast.success('Bill scanned successfully!', {
        description: 'Review the details below and make any edits needed.',
      });
    }
  };

  const handleManualSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    toast.success('Bill added successfully!', {
      description: "We'll keep an eye on price changes for you.",
    });
    onOpenChange(false);
  };

  const handleUploadSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    toast.success('Bill added successfully!', {
      description: "We'll monitor this bill for any price changes.",
    });
    onOpenChange(false);
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-[600px]">
        <DialogHeader>
          <DialogTitle>Add New Bill</DialogTitle>
          <DialogDescription>
            Manually enter your bill details or upload a bill document to automatically extract information.
          </DialogDescription>
        </DialogHeader>

        <Tabs defaultValue="manual" className="mt-4">
          <TabsList className="grid w-full grid-cols-2">
            <TabsTrigger value="manual">Manual Entry</TabsTrigger>
            <TabsTrigger value="upload">Upload Bill</TabsTrigger>
          </TabsList>

          <TabsContent value="manual" className="mt-4">
            <form onSubmit={handleManualSubmit} className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="provider">Provider Name</Label>
                <Input id="provider" placeholder="e.g., Rogers, Netflix, Bell" required />
              </div>

              <div className="space-y-2">
                <Label htmlFor="category">Category</Label>
                <Select required>
                  <SelectTrigger>
                    <SelectValue placeholder="Select a category" />
                  </SelectTrigger>
                  <SelectContent>
                    {categories.map((cat) => (
                      <SelectItem key={cat} value={cat.toLowerCase()}>
                        {cat}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="amount">Amount</Label>
                  <Input
                    id="amount"
                    type="number"
                    step="0.01"
                    placeholder="0.00"
                    required
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="dueDate">Next Due Date</Label>
                  <Input id="dueDate" type="date" required />
                </div>
              </div>

              <div className="flex items-center space-x-2">
                <Checkbox id="promo" />
                <Label htmlFor="promo" className="text-sm font-normal cursor-pointer">
                  This is a promotional rate
                </Label>
              </div>

              <div className="flex justify-end gap-2 pt-4">
                <Button type="button" variant="outline" onClick={() => onOpenChange(false)}>
                  Cancel
                </Button>
                <Button type="submit">Add Bill</Button>
              </div>
            </form>
          </TabsContent>

          <TabsContent value="upload" className="mt-4">
            <form onSubmit={handleUploadSubmit} className="space-y-4">
              <div className="border-2 border-dashed border-border rounded-lg p-8 text-center hover:border-primary transition-smooth cursor-pointer">
                <input
                  type="file"
                  id="file-upload"
                  className="hidden"
                  accept=".pdf,.jpg,.jpeg,.png"
                  onChange={handleFileUpload}
                />
                <label htmlFor="file-upload" className="cursor-pointer">
                  {uploadedFile ? (
                    <div className="flex items-center justify-center gap-2">
                      <FileText className="h-8 w-8 text-primary" />
                      <div className="text-left">
                        <p className="font-medium">{uploadedFile.name}</p>
                        <p className="text-sm text-muted-foreground">
                          Click to change file
                        </p>
                      </div>
                    </div>
                  ) : (
                    <>
                      <Upload className="h-10 w-10 mx-auto mb-4 text-muted-foreground" />
                      <p className="text-sm font-medium mb-1">
                        Click to upload or drag and drop
                      </p>
                      <p className="text-xs text-muted-foreground">
                        PDF, JPG, or PNG (max 10MB)
                      </p>
                    </>
                  )}
                </label>
              </div>

              {uploadedFile && (
                <>
                  <div className="space-y-4 p-4 bg-muted/50 rounded-lg">
                    <p className="text-sm font-medium text-muted-foreground">
                      Review extracted information:
                    </p>

                    <div className="space-y-2">
                      <Label htmlFor="parsed-provider">Provider Name</Label>
                      <Input
                        id="parsed-provider"
                        defaultValue={parsedData.provider}
                        required
                      />
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="parsed-category">Category</Label>
                      <Select required defaultValue="internet">
                        <SelectTrigger>
                          <SelectValue placeholder="Select a category" />
                        </SelectTrigger>
                        <SelectContent>
                          {categories.map((cat) => (
                            <SelectItem key={cat} value={cat.toLowerCase()}>
                              {cat}
                            </SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                    </div>

                    <div className="grid grid-cols-2 gap-4">
                      <div className="space-y-2">
                        <Label htmlFor="parsed-amount">Amount</Label>
                        <Input
                          id="parsed-amount"
                          type="number"
                          step="0.01"
                          defaultValue={parsedData.amount}
                          required
                        />
                      </div>

                      <div className="space-y-2">
                        <Label htmlFor="parsed-date">Next Due Date</Label>
                        <Input id="parsed-date" type="date" required />
                      </div>
                    </div>

                    <div className="flex items-center space-x-2">
                      <Checkbox id="parsed-promo" defaultChecked={parsedData.isPromo} />
                      <Label htmlFor="parsed-promo" className="text-sm font-normal cursor-pointer">
                        This is a promotional rate
                      </Label>
                    </div>
                  </div>
                </>
              )}

              <div className="flex justify-end gap-2 pt-4">
                <Button type="button" variant="outline" onClick={() => onOpenChange(false)}>
                  Cancel
                </Button>
                <Button type="submit" disabled={!uploadedFile}>
                  Add Bill
                </Button>
              </div>
            </form>
          </TabsContent>
        </Tabs>
      </DialogContent>
    </Dialog>
  );
};

export default AddBillModal;
