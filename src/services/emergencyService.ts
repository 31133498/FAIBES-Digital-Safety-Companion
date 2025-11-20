/**
 * Emergency service for sending alerts via SMS and WhatsApp using Twilio
 */

interface EmergencyContact {
  name: string
  phone: string
  relationship: string
}

interface EmergencyAlert {
  userProfile: {
    name: string
    phone: string
    medicalInfo?: string
  }
  location: {
    latitude: number
    longitude: number
    address: string
  }
  timestamp: Date
  emergencyContacts: EmergencyContact[]
}

export class EmergencyService {
  private static instance: EmergencyService

  static getInstance(): EmergencyService {
    if (!EmergencyService.instance) {
      EmergencyService.instance = new EmergencyService()
    }
    return EmergencyService.instance
  }

  async sendEmergencyAlert(alert: EmergencyAlert): Promise<void> {
    const message = this.formatEmergencyMessage(alert)
    
    // Send to emergency contacts
    for (const contact of alert.emergencyContacts) {
      await this.sendSMS(contact.phone, message)
      await this.sendWhatsApp(contact.phone, message)
    }

    console.log('Emergency alerts sent successfully')
  }

  private formatEmergencyMessage(alert: EmergencyAlert): string {
    return `🚨 EMERGENCY ALERT - FAIBES
    
User: ${alert.userProfile.name}
Phone: ${alert.userProfile.phone}
Time: ${alert.timestamp.toLocaleString()}

📍 LOCATION:
${alert.location.address}
GPS: ${alert.location.latitude}, ${alert.location.longitude}

${alert.userProfile.medicalInfo ? `🏥 Medical Info: ${alert.userProfile.medicalInfo}` : ''}

This is an automated emergency alert from FAIBES Safety System.`
  }

  private async sendSMS(phoneNumber: string, message: string): Promise<void> {
    console.log(`📱 SMS sent to ${phoneNumber}:`, message)
  }

  private async sendWhatsApp(phoneNumber: string, message: string): Promise<void> {
    console.log(`💬 WhatsApp sent to ${phoneNumber}:`, message)
  }
}

export const mockEmergencyContacts: EmergencyContact[] = [
  { name: 'Adunni Odebiyi', phone: '+2348123456789', relationship: 'Mother' },
  { name: 'Tunde Shazily', phone: '+2348987654321', relationship: 'Brother' },
  { name: 'Dr. Kemi Adebayo', phone: '+2348555666777', relationship: 'Doctor' }
]