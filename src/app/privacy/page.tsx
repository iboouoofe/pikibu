import type { Metadata } from 'next'
import Link from 'next/link'
import { Shield, ArrowLeft } from 'lucide-react'

export const metadata: Metadata = {
  title: 'Gizlilik Politikası',
  description: 'Pikibu (com.pikibu.app) Gizlilik ve KVKK Politikası.',
}

export default function PrivacyPolicyPage() {
  return (
    <div style={{ minHeight: '100dvh', background: 'var(--bg-base)', color: 'var(--text-primary)', padding: '32px 16px 64px' }}>
      <div style={{ maxWidth: '720px', margin: '0 auto' }}>
        <div style={{ marginBottom: '24px' }}>
          <Link
            href="/login"
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '8px',
              color: 'var(--accent)',
              fontSize: '14px',
              fontWeight: 600,
              textDecoration: 'none',
            }}
          >
            <ArrowLeft size={16} /> Pikibu&apos;ya Dön
          </Link>
        </div>

        <div
          style={{
            background: 'var(--bg-surface)',
            borderRadius: 'var(--radius-xl, 20px)',
            border: '1px solid var(--border-light)',
            padding: '28px 24px',
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '16px' }}>
            <div
              style={{
                width: '44px',
                height: '44px',
                borderRadius: '14px',
                background: 'var(--accent-soft, rgba(0,113,227,0.1))',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                flexShrink: 0,
              }}
            >
              <Shield size={22} color="var(--accent, #0071e3)" />
            </div>
            <div>
              <h1 style={{ fontSize: '24px', fontWeight: 800, margin: 0 }}>Pikibu Gizlilik Politikası</h1>
              <p style={{ fontSize: '13px', color: 'var(--text-muted)', margin: '4px 0 0' }}>
                Uygulama: Pikibu (com.pikibu.app) · Geliştirici: Bebiko Admin · Son Güncelleme: 25 Aralık 2026
              </p>
            </div>
          </div>

          <div style={{ fontSize: '15px', color: 'var(--text-secondary)', lineHeight: 1.7, display: 'flex', flexDirection: 'column', gap: '18px' }}>
            <p>
              Bu Gizlilik Politikası, <strong>Pikibu</strong> mobil ve web uygulamasını (<code>com.pikibu.app</code>) kullandığınızda kişisel verilerinizin ve bebeğinizle ilgili girdiğiniz takip kayıtlarının nasıl toplandığını, kullanıldığını, saklandığını ve korunduğunu açıklar.
            </p>

            <section>
              <h2 style={{ fontSize: '17px', fontWeight: 700, color: 'var(--text-primary)', marginBottom: '6px' }}>1. Toplanan Veriler</h2>
              <ul style={{ paddingLeft: '20px', margin: 0 }}>
                <li><strong>Hesap Bilgileri:</strong> Kayıt veya giriş sırasında paylaştığınız ad soyad, e-posta adresi ve kimlik doğrulama bilgileri (e-posta/şifre veya Google OAuth).</li>
                <li><strong>Bebek Profili Bilgileri:</strong> Bebeğinizin adı (veya takma adı), doğum tarihi ve isteğe bağlı olarak cinsiyet bilgisi.</li>
                <li><strong>Gelişim ve Takip Kayıtları:</strong> Uygulama içinde kendi isteğinizle eklediğiniz uyku süreleri, beslenme/ek gıda ve alerji notları, bez değişimi kayıtları, aşı takvimi işaretlemeleri ve sağlık notları.</li>
                <li><strong>Cihaz ve Tercih Bilgileri:</strong> Tema seçimi, bildirim tercihleri ve oturum çerezleri gibi uygulamanın çalışması için gerekli teknik veriler.</li>
              </ul>
            </section>

            <section>
              <h2 style={{ fontSize: '17px', fontWeight: 700, color: 'var(--text-primary)', marginBottom: '6px' }}>2. Verilerin Kullanım Amaçları</h2>
              <ul style={{ paddingLeft: '20px', margin: 0 }}>
                <li>Uyku penceresi (SweetSpot) tahminleri, büyüme atakları (Wonder Weeks) hesaplamaları ve yaşa uygun aşı/ek gıda önerileri sunmak.</li>
                <li>Hesabınızı doğrulamak, verilerinizi cihazlarınız arasında güvenle senkronize etmek ve yedeklemek.</li>
                <li>Uygulama performansını ve kararlılığını sağlamak.</li>
              </ul>
            </section>

            <section>
              <h2 style={{ fontSize: '17px', fontWeight: 700, color: 'var(--text-primary)', marginBottom: '6px' }}>3. Veri Paylaşımı ve Üçüncü Taraflar</h2>
              <p style={{ margin: 0 }}>
                Pikibu, kişisel verilerinizi veya bebeğinize ait sağlık, uyku ve beslenme kayıtlarını <strong>üçüncü taraf reklam ağlarına veya veri aracılarına satmaz ve kiralamaz</strong>. Veriler yalnızca uygulamanın çalışması için zorunlu olan güvenli bulut altyapı sağlayıcıları (kimlik doğrulama ve veritabanı barındırma için Supabase, uygulama sunumu için Vercel) üzerinden işlenir.
              </p>
            </section>

            <section>
              <h2 style={{ fontSize: '17px', fontWeight: 700, color: 'var(--text-primary)', marginBottom: '6px' }}>4. Veri Güvenliği</h2>
              <p style={{ margin: 0 }}>
                Tüm veriler aktarım sırasında HTTPS (SSL/TLS) protokolü ile şifrelenir. Hesap erişimleri kimlik doğrulama kontrolleri ile korunur ve yalnızca oturum açmış ilgili kullanıcı kendi kayıtlarına erişebilir.
              </p>
            </section>

            <section>
              <h2 style={{ fontSize: '17px', fontWeight: 700, color: 'var(--text-primary)', marginBottom: '6px' }}>5. Veri Dışa Aktarma ve Silme Hakları</h2>
              <p style={{ margin: 0 }}>
                KVKK ve ilgili veri koruma düzenlemeleri kapsamında verilerinize dilediğiniz zaman erişebilir, uygulama içindeki <em>Ayarlar → Gizlilik ve Güvenlik → Verilerimi İndir</em> seçeneğiyle verilerinizi JSON formatında indirebilir ve <em>Hesabımı Kalıcı Olarak Sil</em> seçeneğiyle hesabınızı ve tüm ilişkili bebek kayıtlarını kalıcı olarak silebilirsiniz.
              </p>
            </section>

            <section>
              <h2 style={{ fontSize: '17px', fontWeight: 700, color: 'var(--text-primary)', marginBottom: '6px' }}>6. Çocukların Gizliliği</h2>
              <p style={{ margin: 0 }}>
                Pikibu, yalnızca ebeveynler ve bakım veren yetişkinler tarafından kullanılmak üzere tasarlanmıştır. 13 yaşın altındaki çocuklardan doğrudan kişisel veri toplanmaz.
              </p>
            </section>

            <section>
              <h2 style={{ fontSize: '17px', fontWeight: 700, color: 'var(--text-primary)', marginBottom: '6px' }}>7. İletişim</h2>
              <p style={{ margin: 0 }}>
                Gizlilik politikamız veya veri silme taleplerinizle ilgili her türlü soru için geliştirici ekibimize <strong>destek@pikibu.app</strong> adresinden ulaşabilirsiniz.
              </p>
            </section>
          </div>
        </div>
      </div>
    </div>
  )
}
