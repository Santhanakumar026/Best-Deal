export const metadata = {
  title: 'Affiliate Disclaimer | Buying Guide',
  description: 'Our affiliate disclosure and how we fund our honest reviews.',
}

export default function AffiliateDisclaimerPage() {
  return (
    <div className="min-h-screen bg-background pt-32 pb-24 px-4">
      <div className="max-w-4xl mx-auto prose prose-invert">
        <h1 className="text-4xl md:text-5xl font-black mb-8">Affiliate Disclaimer</h1>
        
        <div className="glass-card p-8 rounded-2xl space-y-6 text-muted-foreground text-lg leading-relaxed">
          <p>
            At <strong>Buying Guide</strong>, our primary goal is to help you make informed purchasing decisions by providing honest, unbiased reviews and comprehensive buying guides. 
          </p>

          <p>
            To keep this website running and completely free for our readers, we participate in various affiliate marketing programs. This means that when you click on links to various merchants on this site and make a purchase, this can result in a commission that is credited to this site.
          </p>

          <h3 className="text-2xl font-bold text-foreground mt-8 mb-4">Amazon Associates Program</h3>
          <p>
            Buying Guide is a participant in the Amazon Services LLC Associates Program, an affiliate advertising program designed to provide a means for sites to earn advertising fees by advertising and linking to Amazon.in and Amazon.com.
          </p>

          <h3 className="text-2xl font-bold text-foreground mt-8 mb-4">Does this affect how we review products?</h3>
          <p>
            <strong>Absolutely not.</strong> Our recommendations are always based on our own independent research, analysis, and expert opinions. We only recommend products that we genuinely believe deliver value to our readers. The compensation received will never influence the content, topics, or posts made on this blog.
          </p>

          <h3 className="text-2xl font-bold text-foreground mt-8 mb-4">Your Trust Matters</h3>
          <p>
            We highly value the trust you place in us. If you have any questions regarding our affiliate relationships or how we review products, please feel free to reach out. Thank you for supporting our work!
          </p>
        </div>
      </div>
    </div>
  )
}
