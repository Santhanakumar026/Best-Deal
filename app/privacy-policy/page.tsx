export const metadata = {
  title: 'Privacy Policy | Buying Guide',
  description: 'Learn how we collect, use, and protect your data.',
}

export default function PrivacyPolicyPage() {
  return (
    <div className="min-h-screen bg-background pt-32 pb-24 px-4">
      <div className="max-w-4xl mx-auto prose prose-invert">
        <h1 className="text-4xl md:text-5xl font-black mb-8">Privacy Policy</h1>
        
        <div className="glass-card p-8 rounded-2xl space-y-6 text-muted-foreground text-lg leading-relaxed">
          <p>
            Welcome to <strong>Buying Guide</strong>. We respect your privacy and are committed to protecting your personal data. This privacy policy will inform you as to how we look after your personal data when you visit our website.
          </p>

          <h3 className="text-2xl font-bold text-foreground mt-8 mb-4">1. Information We Collect</h3>
          <p>
            When you visit our site, we may automatically collect certain information about your device, including information about your web browser, IP address, time zone, and some of the cookies that are installed on your device. Additionally, as you browse the site, we collect information about the individual web pages or products that you view, and information about how you interact with the site.
          </p>

          <h3 className="text-2xl font-bold text-foreground mt-8 mb-4">2. Cookies and Tracking Technologies</h3>
          <p>
            We use "cookies" to collect information and improve our services. A cookie is a small data file that we transfer to your device. We use cookies for analytics and to understand how users engage with our site. We also use affiliate link tracking to measure the effectiveness of our content.
          </p>

          <h3 className="text-2xl font-bold text-foreground mt-8 mb-4">3. Third-Party Links & Affiliate Marketing</h3>
          <p>
            Our website contains links to third-party merchant sites (such as Amazon). If you click on a third-party link, you will be directed to that site. Note that these external sites are not operated by us. We strongly advise you to review the Privacy Policy of these websites. We have no control over, and assume no responsibility for the content, privacy policies, or practices of any third-party sites or services.
          </p>

          <h3 className="text-2xl font-bold text-foreground mt-8 mb-4">4. How We Use Your Information</h3>
          <p>
            We use the information we collect to:
          </p>
          <ul className="list-disc pl-6 space-y-2">
            <li>Improve and optimize our website</li>
            <li>Understand how our readers use the site (Analytics)</li>
            <li>Track affiliate sales and performance</li>
            <li>Protect against fraud and ensure security</li>
          </ul>

          <h3 className="text-2xl font-bold text-foreground mt-8 mb-4">5. Changes to This Policy</h3>
          <p>
            We may update our Privacy Policy from time to time in order to reflect changes to our practices or for other operational, legal, or regulatory reasons. We advise you to review this page periodically for any changes.
          </p>

          <p className="mt-8">
            <strong>Last Updated:</strong> {new Date().toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' })}
          </p>
        </div>
      </div>
    </div>
  )
}
