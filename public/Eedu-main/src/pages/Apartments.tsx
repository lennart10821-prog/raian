import { useState } from 'react'
import { Link } from 'react-router-dom'
import { useTranslation } from 'react-i18next'
import { Button } from '@/components/ui/button'
import { Card, CardContent } from '@/components/ui/card'
import { ArrowRight } from 'lucide-react'
import { apartments, Apartment } from '@/data/apartments'

const Apartments = () => {
  const { t } = useTranslation()
  const [filters, setFilters] = useState({
    bedrooms: '',
    floor: '',
    minPrice: '',
    maxPrice: '',
    status: 'available',
  })

  const filteredApartments = apartments.filter((apt) => {
    if (filters.bedrooms && apt.bedrooms !== parseInt(filters.bedrooms)) return false
    if (filters.floor && apt.floor !== parseInt(filters.floor)) return false
    if (filters.minPrice && apt.price < parseInt(filters.minPrice)) return false
    if (filters.maxPrice && apt.price > parseInt(filters.maxPrice)) return false
    if (filters.status && apt.status !== filters.status) return false
    return true
  })

  const handleFilterChange = (key: string, value: string) => {
    setFilters({ ...filters, [key]: value })
  }

  const resetFilters = () => {
    setFilters({
      bedrooms: '',
      floor: '',
      minPrice: '',
      maxPrice: '',
      status: 'available',
    })
  }

  const uniqueFloors = [...new Set(apartments.map(apt => apt.floor))].sort((a, b) => a - b)
  const uniqueBedrooms = [...new Set(apartments.map(apt => apt.bedrooms))].sort((a, b) => a - b)

  return (
    <div className="min-h-screen bg-background">
      <section className="py-24">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h1 className="text-4xl md:text-5xl font-light tracking-tight mb-4">
              {t('apartments.title')}
            </h1>
            <p className="text-lg text-muted-foreground font-light">
              {t('apartments.subtitle')}
            </p>
          </div>

          {/* Filters */}
          <Card className="mb-12 p-6">
            <div className="grid md:grid-cols-5 gap-4">
              <div>
                <label className="text-sm font-medium mb-2 block">
                  {t('apartments.filter.bedrooms')}
                </label>
                <select
                  value={filters.bedrooms}
                  onChange={(e) => handleFilterChange('bedrooms', e.target.value)}
                  className="w-full px-3 py-2 border border-input rounded-md bg-background"
                >
                  <option value="">All</option>
                  {uniqueBedrooms.map((bedrooms) => (
                    <option key={bedrooms} value={bedrooms.toString()}>
                      {bedrooms}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="text-sm font-medium mb-2 block">
                  {t('apartments.filter.floor')}
                </label>
                <select
                  value={filters.floor}
                  onChange={(e) => handleFilterChange('floor', e.target.value)}
                  className="w-full px-3 py-2 border border-input rounded-md bg-background"
                >
                  <option value="">All</option>
                  {uniqueFloors.map((floor) => (
                    <option key={floor} value={floor.toString()}>
                      {floor}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="text-sm font-medium mb-2 block">
                  {t('apartments.filter.price')} (€)
                </label>
                <div className="flex gap-2">
                  <input
                    type="number"
                    placeholder="Min"
                    value={filters.minPrice}
                    onChange={(e) => handleFilterChange('minPrice', e.target.value)}
                    className="w-full px-3 py-2 border border-input rounded-md bg-background"
                  />
                  <input
                    type="number"
                    placeholder="Max"
                    value={filters.maxPrice}
                    onChange={(e) => handleFilterChange('maxPrice', e.target.value)}
                    className="w-full px-3 py-2 border border-input rounded-md bg-background"
                  />
                </div>
              </div>

              <div>
                <label className="text-sm font-medium mb-2 block">Status</label>
                <select
                  value={filters.status}
                  onChange={(e) => handleFilterChange('status', e.target.value)}
                  className="w-full px-3 py-2 border border-input rounded-md bg-background"
                >
                  <option value="">All</option>
                  <option value="available">{t('apartmentDetail.available')}</option>
                  <option value="reserved">{t('apartmentDetail.reserved')}</option>
                  <option value="sold">{t('apartmentDetail.sold')}</option>
                </select>
              </div>

              <div className="flex items-end gap-2">
                <Button onClick={resetFilters} variant="outline" className="w-full">
                  {t('apartments.filter.reset')}
                </Button>
              </div>
            </div>
          </Card>

          {/* Apartments Grid */}
          {filteredApartments.length > 0 ? (
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredApartments.map((apt) => (
                <Link key={apt.id} to={`/apartments/${apt.id}`}>
                  <Card className="h-full hover:shadow-lg transition-shadow duration-300 group">
                    <CardContent className="p-6 space-y-4">
                      <div className="flex items-start justify-between">
                        <div>
                          <div className="text-2xl font-light mb-1">
                            {t('apartments.card.floor', { floor: apt.floor })}, apt {apt.id.split('-')[1].slice(-2)}
                          </div>
                          <div className="text-sm text-muted-foreground">
                            {t('apartments.card.bedrooms', { count: apt.bedrooms })}
                          </div>
                        </div>
                        <span className={`text-xs px-2 py-1 rounded ${
                          apt.status === 'available' ? 'bg-green-100 text-green-800' :
                          apt.status === 'reserved' ? 'bg-yellow-100 text-yellow-800' :
                          'bg-gray-100 text-gray-800'
                        }`}>
                          {t(`apartmentDetail.${apt.status}`)}
                        </span>
                      </div>

                      <div className="space-y-2">
                        <div className="flex justify-between text-sm">
                          <span className="text-muted-foreground">{t('apartmentDetail.net')}</span>
                          <span className="font-medium">{apt.size_m2_net} m²</span>
                        </div>
                        <div className="flex justify-between text-sm">
                          <span className="text-muted-foreground">{t('apartmentDetail.balcony')}</span>
                          <span className="font-medium">{apt.balcony_m2} m²</span>
                        </div>
                      </div>

                      <div className="pt-4 border-t border-border">
                        {apt.price_visible ? (
                          <div className="text-2xl font-light">
                            €{apt.price.toLocaleString()}
                          </div>
                        ) : (
                          <div className="text-lg font-light text-muted-foreground">
                            {t('apartmentDetail.priceOnRequest')}
                          </div>
                        )}
                      </div>

                      <div className="text-sm text-primary group-hover:text-primary/80 flex items-center">
                        {t('apartments.card.viewDetails')}
                        <ArrowRight className="ml-1 w-4 h-4" />
                      </div>
                    </CardContent>
                  </Card>
                </Link>
              ))}
            </div>
          ) : (
            <div className="text-center py-12">
              <p className="text-muted-foreground text-lg">
                No apartments found matching your criteria.
              </p>
            </div>
          )}
        </div>
      </section>
    </div>
  )
}

export default Apartments
