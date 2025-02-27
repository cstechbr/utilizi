export const config = {
    amp: true,
  }
  
  export default function AmpPage() {
    return (
      <div>
        <h1>Página AMP</h1>
        <p>Esta é uma página otimizada para AMP.</p>
  
        {/* Anúncios AMP devem ser usados apenas em páginas AMP */}
        <amp-ad
          width="100vw"
          height="320"
          type="adsense"
          data-ad-client="ca-pub-3689459107369386"
          data-ad-slot="6909562272"
          data-auto-format="rspv"
          data-full-width=""
        >
          <div overflow=""></div>
        </amp-ad>
  
        <amp-auto-ads type="adsense" data-ad-client="ca-pub-3689459107369386" />
      </div>
    )
  }
  
  