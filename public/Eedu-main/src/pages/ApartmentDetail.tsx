import { useParams, Link, Navigate } from 'react-router-dom'
import { useTranslation } from 'react-i18next'
import { Button } from '@/components/ui/button'
import { Card, CardContent } from '@/components/ui/card'
import { ArrowLeft, Mail, Phone } from 'lucide-react'
import { apartments } from '@/data/apartments'

const ApartmentDetail = () => {
  const { id } = useParams<{ id: string }>()
  const { t } = useTranslation()
  const apartment = apartments.find(apt => apt.id === id)

  if (!apartment) {
    return <Navigate to="/apartments" replace />
  }

  return (
    <div className="min-h-screen bg-background">
      <section className="py-24">
        <div className="container mx-auto px-4 max-w-6xl">
          <Link to="/apartments" className="inline-flex items-center text-muted-foreground hover:text-primary mb-8">
            <ArrowLeft className="w-4 h-4 mr-2" />
            {t('apartments.title')}
          </Link>

          <div className="grid md:grid-cols-2 gap-12 mb-12">
            <div>
              <div className="aspect-video bg-secondary rounded-lg mb-6 flex items-center justify-center">
                <span className="text-muted-foreground">Apartment Image</span>
              </div>
            </div>

            <div>
              <h1 className="text-4xl md:text-5xl font-light tracking-tight mb-4">
                {t('apartments.card.floor', { floor: apartment.floor })}, Apartment {apartment.id.split('-')[1].slice(-2)}
              </h1>

              <div className="space-y-6 mb-8">
                <Card>
                  <CardContent className="p-6">
                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <div className="text-sm text-muted-foreground mb-1">
                          {t('apartmentDetail.net')}
                        </div>
                        <div className="text-2xl font-light">
                          {apartment.size_m2_net} m²
                        </div>
                      </div>
                      <div>
                        <div className="text-sm text-muted-foreground mb-1">
                          {t('apartmentDetail.gross')}
                        </div>
                        <div className="text-2xl font-light">
                          {apartment.size_m2_gross} m²
                        </div>
                      </div>
                      <div>
                        <div className="text-sm text-muted-foreground mb-1">
                          {t('apartmentDetail.balcony')}
                        </div>
                        <div className="text-2xl font-light">
                          {apartment.balcony_m2} m²
                        </div>
                      </div>
                      <div>
                        <div className="text-sm text-muted-foreground mb-1">
                          {t('apartments.card.bedrooms', { count: apartment.bedrooms })}
                        </div>
                        <div className="text-2xl font-light">
                          {apartment.bedrooms}
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>

                <Card>
                  <CardContent className="p-6">
                    <div className="flex items-center justify-between mb-4">
                      <div className="text-sm text-muted-foreground">
                        {t('apartmentDetail.status')}
                      </div>
                      <span className={`text-xs px-2 py-1 rounded ${
                        apartment.status === 'available' ? 'bg-green-100 text-green-800' :
                        apartment.status === 'reserved' ? 'bg-yellow-100 text-yellow-800' :
                        'bg-gray-100 text-gray-800'
                      }`}>
                        {t(`apartmentDetail.${apartment.status}`)}
                      </span>
                    </div>
                    <div className="pt-4 border-t border-border">
                      {apartment.price_visible ? (
                        <div>
                          <div className="text-sm text-muted-foreground mb-1">
                            {t('apartmentDetail.price')}
                          </div>
                          <div className="text-4xl font-light">
                            €{apartment.price.toLocaleString()}
                          </div>
                        </div>
                      ) : (
                        <div className="text-2xl font-light text-muted-foreground">
                          {t('apartmentDetail.priceOnRequest')}
                        </div>
                      )}
                    </div>
                  </CardContent>
                </Card>
              </div>

              <div className="flex flex-col sm:flex-row gap-4">
                <Button variant="premium" size="lg" asChild className="flex-1">
                  <Link to="/contact">
                    {t('apartmentDetail.schedule')}
                  </Link>
                </Button>
                <Button variant="outline" size="lg" asChild className="flex-1">
                  <Link to="/contact">
                    {t('apartmentDetail.contact')}
                  </Link>
                </Button>
              </div>
            </div>
          </div>

          <Card>
            <CardContent className="p-8">
              <h2 className="text-2xl font-light mb-6">Contact Information</h2>
              <div className="grid md:grid-cols-2 gap-6">
                <div className="flex items-center space-x-4">
                  <Phone className="w-5 h-5 text-primary" />
                  <div>
                    <div className="text-sm text-muted-foreground">Phone</div>
                    <div className="font-medium">+372 123 4567</div>
                  </div>
                </div>
                <div className="flex items-center space-x-4">
                  <Mail className="w-5 h-5 text-primary" />
                  <div>
                    <div className="text-sm text-muted-foreground">Email</div>
                    <div className="font-medium">info@eeduapartments.ee</div>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </section>
    </div>
  )
}

export default ApartmentDetail
