// Gmail Integration Service
export const GmailService = {
  // Simple mailto function
  sendEmail: (to, subject, body) => {
    const mailtoLink = `mailto:${to}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`
    window.open(mailtoLink, '_blank')
  },

  // For more advanced integration (optional)
  initializeGmailAPI: () => {
    // This would initialize Google OAuth for Gmail API
    console.log('Gmail API would be initialized here')
  },

  // Contact form to Gmail integration
  sendContactForm: async (formData) => {
    // Using EmailJS or similar service as proxy
    try {
      // Example with EmailJS (you'd need to set this up)
      const response = await emailjs.send(
        'service_id',
        'template_id',
        formData,
        'public_key'
      )
      return { success: true, data: response }
    } catch (error) {
      console.error('Error sending email:', error)
      return { success: false, error }
    }
  }
}

// Quick Contact Button Component (for reuse)
export const QuickContactButton = ({ email = 'contact@enawaste.com', label = 'Contact via Gmail' }) => {
  const handleClick = () => {
    GmailService.sendEmail(
      email,
      'Enawaste Inquiry',
      'Hello Enawaste team,\n\nI would like to inquire about your services.'
    )
  }

  return (
    <button
      onClick={handleClick}
      className="flex items-center gap-2 bg-red-600 hover:bg-red-700 text-white px-4 py-2 rounded-lg transition"
    >
      <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
        <path d="M20 4H4c-1.1 0-1.99.9-1.99 2L2 18c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V6c0-1.1-.9-2-2-2zm0 4l-8 5-8-5V6l8 5 8-5v2z"/>
      </svg>
      {label}
    </button>
  )
}