import { useState } from 'react'
import { motion } from 'framer-motion'
import { useNavigate } from 'react-router-dom'
import { PageLayout } from '@/components/layout/PageLayout'
import { SettingsCard } from '@/components/settings/SettingsCard'
import { SettingsItem } from '@/components/settings/SettingsItem'
import { Toggle } from '@/components/ui/Toggle'
import { Button } from '@/components/ui/Button'
import { Icon } from '@/components/ui/Icon'

/**
 * Comprehensive Settings page for FAIBES safety preferences
 */
export function Settings() {
  const navigate = useNavigate()
  const [settings, setSettings] = useState({
    shakeToAlert: true,
    silentMode: false,
    voiceTrigger: true,
    locationSharing: true
  })

  const handleToggle = (key: keyof typeof settings) => {
    setSettings(prev => ({ ...prev, [key]: !prev[key] }))
  }

  const handleLogout = () => {
    console.log('Logging out...')
    navigate('/dashboard')
  }

  return (
    <PageLayout>
      <div className="px-4 sm:px-8 lg:px-10 flex flex-1 justify-center py-5">
        <div className="layout-content-container flex flex-col w-full max-w-[960px] flex-1">
          {/* Breadcrumb Navigation */}
          <motion.div 
            className="flex items-center gap-2 text-sm mb-6"
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.3 }}
          >
            <button 
              onClick={() => navigate('/dashboard')}
              className="text-text-charcoal/60 dark:text-text-light/60 hover:text-text-charcoal dark:hover:text-text-light transition-colors"
            >
              Dashboard
            </button>
            <Icon name="chevron_right" size="sm" className="text-text-charcoal/40 dark:text-text-light/40" />
            <span className="text-text-charcoal dark:text-text-light font-medium">Settings</span>
          </motion.div>

          <main className="flex-1 p-4 sm:p-6 lg:p-8">
            <div className="flex flex-col gap-8">
              {/* Page Header */}
              <motion.div 
                className="flex flex-wrap justify-between gap-3"
                initial={{ opacity: 0, y: -20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5 }}
              >
                <div className="flex min-w-72 flex-col gap-2">
                  <p className="text-text-charcoal dark:text-text-light text-4xl font-black tracking-tighter">
                    Settings
                  </p>
                  <p className="text-text-charcoal/70 dark:text-text-light/70 text-base font-normal">
                    Manage your account, privacy, and safety preferences.
                  </p>
                </div>
              </motion.div>

              <div className="flex flex-col gap-6">
                {/* Account & Identity */}
                <SettingsCard title="Account & Identity" index={0}>
                  <SettingsItem
                    icon="person"
                    title="Profile Information"
                    description="Manage your name, email, and phone number."
                    onClick={() => navigate('/digital-id')}
                    hasChevron
                  />
                  <SettingsItem
                    icon="lock"
                    title="Change Password"
                    description="Update your security credentials."
                    onClick={() => console.log('Change password')}
                    hasChevron
                  />
                  <SettingsItem
                    icon="shield_person"
                    title="Emergency Contacts"
                    description="Add or remove trusted contacts for alerts."
                    onClick={() => navigate('/contacts')}
                    hasChevron
                  />
                </SettingsCard>

                {/* Safety Preferences */}
                <SettingsCard title="Safety Preferences" index={1}>
                  <SettingsItem
                    icon="vibration"
                    title="Shake to Alert"
                    description="Trigger an alert by shaking your device."
                    rightElement={
                      <Toggle
                        checked={settings.shakeToAlert}
                        onChange={() => handleToggle('shakeToAlert')}
                      />
                    }
                  />
                  <SettingsItem
                    icon="notifications_off"
                    title="Silent Alert Mode"
                    description="Send alerts without any sound or visual cues."
                    rightElement={
                      <Toggle
                        checked={settings.silentMode}
                        onChange={() => handleToggle('silentMode')}
                      />
                    }
                  />
                </SettingsCard>

                {/* Voice Trigger Setup */}
                <SettingsCard title="Voice Trigger Setup" index={2}>
                  <SettingsItem
                    icon="keyboard_voice"
                    title="Enable Voice Trigger"
                    description="Activate alerts using your voice."
                    rightElement={
                      <Toggle
                        checked={settings.voiceTrigger}
                        onChange={() => handleToggle('voiceTrigger')}
                      />
                    }
                  />
                  <SettingsItem
                    icon="record_voice_over"
                    title="Manage Voice Phrases"
                    description="Customize your personal alert phrases."
                    onClick={() => navigate('/voice-trigger')}
                    hasChevron
                  />
                </SettingsCard>

                {/* Location & Permissions */}
                <SettingsCard title="Location & Permissions" index={3}>
                  <SettingsItem
                    icon="share_location"
                    title="Live Location Sharing"
                    description="Allow contacts to see your location during an alert."
                    rightElement={
                      <Toggle
                        checked={settings.locationSharing}
                        onChange={() => handleToggle('locationSharing')}
                      />
                    }
                  />
                  <SettingsItem
                    icon="tune"
                    title="Manage App Permissions"
                    description="Control access to camera, microphone, and location."
                    onClick={() => console.log('Manage permissions')}
                    hasChevron
                  />
                </SettingsCard>

                {/* Data & Privacy */}
                <SettingsCard title="Data & Privacy" index={4}>
                  <SettingsItem
                    icon="policy"
                    title="Privacy Policy"
                    description="Read about how we handle your data."
                    onClick={() => console.log('Privacy policy')}
                    hasChevron
                  />
                  <SettingsItem
                    icon="download_for_offline"
                    title="Download Your Data"
                    description="Request a copy of your personal data."
                    onClick={() => console.log('Download data')}
                    hasChevron
                  />
                </SettingsCard>

                {/* Logout Button */}
                <motion.div 
                  className="pt-4"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.8, duration: 0.4 }}
                >
                  <Button
                    variant="secondary"
                    size="lg"
                    className="w-full bg-emergency/10 text-emergency hover:bg-emergency/20 font-bold"
                    onClick={handleLogout}
                  >
                    <Icon name="logout" className="mr-2" />
                    Logout
                  </Button>
                </motion.div>
              </div>
            </div>
          </main>
        </div>
      </div>
    </PageLayout>
  )
}