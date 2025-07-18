import React from 'react';
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Phone, Clock, AlertTriangle, MapPin, Car } from 'lucide-react';

interface EmergencyDialogProps {
  isOpen: boolean;
  onClose: () => void;
}

const EmergencyDialog: React.FC<EmergencyDialogProps> = ({ isOpen, onClose }) => {
  const emergencySteps = [
    'Keep your pet calm and warm',
    'Call us immediately at +44 7911 123456',
    'Do not give food or water unless instructed',
    'Transport your pet safely to our clinic',
    'Bring any medications your pet is currently taking'
  ];

  const emergencyConditions = [
    'Difficulty breathing',
    'Severe bleeding',
    'Loss of consciousness',
    'Suspected poisoning',
    'Severe pain or distress',
    'Inability to urinate',
    'Seizures',
    'Eye injuries',
    'Fractures or trauma'
  ];

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="sm:max-w-lg max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle className="flex items-center space-x-2 text-emergency">
            <AlertTriangle className="h-5 w-5" />
            <span>24/7 Emergency Care</span>
          </DialogTitle>
          <DialogDescription>
            We're here for you and your pet 24 hours a day, 7 days a week.
          </DialogDescription>
        </DialogHeader>

        <div className="space-y-6">
          {/* Emergency Contact */}
          <div className="bg-emergency/10 border border-emergency/20 rounded-lg p-4">
            <h3 className="font-semibold text-emergency mb-2 flex items-center space-x-2">
              <Phone className="h-5 w-5" />
              <span>Emergency Hotline</span>
            </h3>
            <div className="space-y-2">
              <Button 
                variant="destructive" 
                size="lg" 
                className="w-full text-lg font-semibold animate-gentle-pulse"
                onClick={() => window.open('tel:+447911123456')}
              >
                <Phone className="h-5 w-5 mr-2" />
                +44 7911 123456
              </Button>
              <p className="text-sm text-muted-foreground text-center">
                Call immediately for urgent pet emergencies
              </p>
            </div>
          </div>

          {/* Opening Hours */}
          <div className="bg-primary/10 border border-primary/20 rounded-lg p-4">
            <h3 className="font-semibold text-primary mb-2 flex items-center space-x-2">
              <Clock className="h-5 w-5" />
              <span>We're Always Open</span>
            </h3>
            <p className="text-foreground">
              Monday - Sunday: <span className="font-semibold">24 hours</span>
            </p>
            <p className="text-sm text-muted-foreground mt-1">
              ICU staff on-site 24/7 for hospitalized pets
            </p>
          </div>

          {/* Emergency Conditions */}
          <div>
            <h3 className="font-semibold mb-3 flex items-center space-x-2">
              <AlertTriangle className="h-5 w-5 text-emergency" />
              <span>Call immediately if your pet has:</span>
            </h3>
            <div className="grid grid-cols-1 gap-2">
              {emergencyConditions.map((condition, index) => (
                <div key={index} className="flex items-center space-x-2 text-sm">
                  <div className="w-2 h-2 bg-emergency rounded-full"></div>
                  <span>{condition}</span>
                </div>
              ))}
            </div>
          </div>

          {/* What to Do */}
          <div>
            <h3 className="font-semibold mb-3">What to do in an emergency:</h3>
            <div className="space-y-2">
              {emergencySteps.map((step, index) => (
                <div key={index} className="flex items-start space-x-3 text-sm">
                  <div className="flex-shrink-0 w-6 h-6 bg-primary text-primary-foreground rounded-full flex items-center justify-center text-xs font-semibold">
                    {index + 1}
                  </div>
                  <span>{step}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Location */}
          <div className="bg-muted/50 rounded-lg p-4">
            <h3 className="font-semibold mb-2 flex items-center space-x-2">
              <MapPin className="h-5 w-5 text-primary" />
              <span>Our Location</span>
            </h3>
            <p className="text-sm">
              32 Bishop Street<br />
              Birmingham B15 1EP<br />
              United Kingdom
            </p>
            <Button 
              variant="outline" 
              size="sm" 
              className="mt-2"
              onClick={() => window.open('https://maps.google.com/?q=32+Bishop+Street+Birmingham+B15+1EP', '_blank')}
            >
              <Car className="h-4 w-4 mr-2" />
              Get Directions
            </Button>
          </div>

          <div className="flex space-x-3 pt-4">
            <Button onClick={onClose} className="flex-1">
              Close
            </Button>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
};

export default EmergencyDialog;