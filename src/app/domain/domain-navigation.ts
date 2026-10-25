export interface DomainNavigationItem {
  readonly key: string;
  readonly path: string;
  readonly icon: string;
  readonly label: string;
  readonly title: string;
  readonly description: string;
}

export const PRODUCT_NAVIGATION: readonly DomainNavigationItem[] = [
  {
    key: 'products',
    path: 'products',
    icon: 'inventory_2',
    label: 'Ürün Envanteri',
    title: 'Ürün Envanteri',
    description: 'Tüketici ürünlerini model, pazar ve izlenebilirlik bilgileriyle yönetin.',
  },
  {
    key: 'risk-register',
    path: 'risk-register',
    icon: 'shield',
    label: 'Risk Kayıtları',
    title: 'Ürün Risk Kayıtları',
    description: 'Ürün kaynaklı tehlikeleri, maruziyeti ve azaltıcı önlemleri değerlendirin.',
  },
  {
    key: 'supplier-evidence',
    path: 'supplier-evidence',
    icon: 'fact_check',
    label: 'Tedarikçi Kanıtları',
    title: 'Tedarikçi Kanıtları',
    description: 'Test raporu, sertifika ve tedarikçi beyanlarını doğrulayın.',
  },
  {
    key: 'incidents',
    path: 'incidents',
    icon: 'report',
    label: 'Olay ve Şikâyetler',
    title: 'Olay ve Şikâyet Yönetimi',
    description: 'Tüketici olaylarını, şikâyetleri ve güvenlik sinyallerini takip edin.',
  },
  {
    key: 'recalls',
    path: 'recalls',
    icon: 'campaign',
    label: 'Geri Çağırmalar',
    title: 'Geri Çağırma Yönetimi',
    description: 'Etkilenen partileri, bildirimleri ve düzeltici faaliyetleri yönetin.',
  },
];
