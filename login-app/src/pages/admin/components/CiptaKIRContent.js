export function createCiptaKIRContent() {
  return `
    <div id="cipta-kir-content" class="content-section">
      <div class="section-header">
        <h3 class="section-title">Cipta KIR Baru</h3>
        <p class="section-description">Create a new KIR record with comprehensive information</p>
      </div>
      
      <div class="wizard-container">
        <div class="wizard-progress">
          <div class="progress-step active" data-step="1" data-slug="maklumat-asas">
            <div class="step-number">1</div>
            <div class="step-label">Maklumat Asas</div>
          </div>
          <div class="progress-step" data-step="2" data-slug="maklumat-keluarga">
            <div class="step-number">2</div>
            <div class="step-label">Maklumat Keluarga</div>
          </div>
          <div class="progress-step" data-step="3" data-slug="kafa">
            <div class="step-number">3</div>
            <div class="step-label">Pendidikan Agama (KAFA)</div>
          </div>
          <div class="progress-step" data-step="4" data-slug="pendidikan">
            <div class="step-number">4</div>
            <div class="step-label">Pendidikan</div>
          </div>
          <div class="progress-step" data-step="5" data-slug="pekerjaan">
            <div class="step-number">5</div>
            <div class="step-label">Maklumat Pekerjaan</div>
          </div>
          <div class="progress-step" data-step="6" data-slug="kesihatan">
            <div class="step-number">6</div>
            <div class="step-label">Maklumat Kesihatan</div>
          </div>
          <div class="progress-step" data-step="7" data-slug="ekonomi">
            <div class="step-number">7</div>
            <div class="step-label">Ekonomi</div>
          </div>
          <div class="progress-step" data-step="8" data-slug="semak">
            <div class="step-number">8</div>
            <div class="step-label">Semakan & Pengesahan</div>
          </div>
        </div>
        
        <form id="ciptaKIRForm" class="wizard-form">
          <!-- Step 1: Maklumat Asas -->
          <div class="wizard-step active" data-step="1">
            <div class="info-card">
              <div class="section-header">
                <div class="section-icon">
                  <i class="fas fa-user"></i>
                </div>
                <span>Maklumat Peribadi</span>
              </div>
              
              <div class="form-grid">
                <div class="form-group full-width">
                  <label for="gambar_profil">Gambar Profil (Opsional)</label>
                  <input type="file" id="gambar_profil" name="gambar_profil" accept="image/*">
                </div>
                
                <div class="form-group">
                  <label for="nama_penuh">Nama Penuh *</label>
                  <input type="text" id="nama_penuh" name="nama_penuh" required>
                </div>
                
                <div class="form-group">
                  <label for="no_kp">No. KP *</label>
                  <input type="text" id="no_kp" name="no_kp" required pattern="[0-9]{12}" placeholder="123456789012" maxlength="12">
                </div>
                
                <div class="form-group">
                  <label for="tarikh_lahir">Tarikh Lahir *</label>
                  <input type="date" id="tarikh_lahir" name="tarikh_lahir" required>
                </div>
                
                <div class="form-group">
                  <label for="umur">Umur</label>
                  <input type="number" id="umur" name="umur" readonly>
                </div>
                
                <div class="form-group">
                  <label for="jantina">Jantina *</label>
                  <select id="jantina" name="jantina" required>
                    <option value="">Pilih Jantina</option>
                    <option value="Lelaki">Lelaki</option>
                    <option value="Perempuan">Perempuan</option>
                  </select>
                </div>
                
                <div class="form-group">
                  <label for="bangsa">Bangsa *</label>
                  <select id="bangsa" name="bangsa" required>
                    <option value="">Pilih Bangsa</option>
                    <option value="Melayu">Melayu</option>
                    <option value="Cina">Cina</option>
                    <option value="India">India</option>
                    <option value="Lain-lain">Lain-lain</option>
                  </select>
                </div>
                
                <div class="form-group">
                  <label for="agama">Agama *</label>
                  <select id="agama" name="agama" required>
                    <option value="">Pilih Agama</option>
                    <option value="Islam">Islam</option>
                    <option value="Kristian">Kristian</option>
                    <option value="Buddha">Buddha</option>
                    <option value="Hindu">Hindu</option>
                    <option value="Lain-lain">Lain-lain</option>
                  </select>
                </div>
                
                <div class="form-group">
                  <label for="telefon_utama">Telefon Utama *</label>
                  <input type="tel" id="telefon_utama" name="telefon_utama" required pattern="[0-9+\\-\\s]+">
                </div>
                
                <div class="form-group">
                  <label for="telefon_kecemasan">Telefon Kecemasan</label>
                  <input type="tel" id="telefon_kecemasan" name="telefon_kecemasan" pattern="[0-9+\\-\\s]+">
                </div>
              </div>
              
              <div class="form-group">
                <label for="alamat">Alamat *</label>
                <textarea id="alamat" name="alamat" rows="3" required></textarea>
              </div>
              
              <div class="form-row">
                <div class="form-group">
                  <label for="poskod">Poskod *</label>
                  <input type="text" id="poskod" name="poskod" required>
                </div>
                
                <div class="form-group">
                  <label for="bandar">Bandar *</label>
                  <input type="text" id="bandar" name="bandar" required>
                </div>
              </div>
              
              <div class="form-row">
                <div class="form-group">
                  <label for="negeri">Negeri *</label>
                  <select id="negeri" name="negeri" required>
                    <option value="">Pilih Negeri</option>
                    <option value="Johor">Johor</option>
                    <option value="Kedah">Kedah</option>
                    <option value="Kelantan">Kelantan</option>
                    <option value="Melaka">Melaka</option>
                    <option value="Negeri Sembilan">Negeri Sembilan</option>
                    <option value="Pahang">Pahang</option>
                    <option value="Perak">Perak</option>
                    <option value="Perlis">Perlis</option>
                    <option value="Pulau Pinang">Pulau Pinang</option>
                    <option value="Sabah">Sabah</option>
                    <option value="Sarawak">Sarawak</option>
                    <option value="Selangor">Selangor</option>
                    <option value="Terengganu">Terengganu</option>
                    <option value="Wilayah Persekutuan Kuala Lumpur">Wilayah Persekutuan Kuala Lumpur</option>
                    <option value="Wilayah Persekutuan Labuan">Wilayah Persekutuan Labuan</option>
                    <option value="Wilayah Persekutuan Putrajaya">Wilayah Persekutuan Putrajaya</option>
                  </select>
                </div>
                
                <div class="form-group">
                  <label for="tempat_lahir">Tempat Lahir</label>
                  <input type="text" id="tempat_lahir" name="tempat_lahir">
                </div>
              </div>
            </div>
            
            <div class="form-section">
              <h3>Maklumat Keluarga</h3>
              <div class="form-group">
                <label for="bilangan_adik_beradik">Bilangan Adik Beradik</label>
                <input type="number" id="bilangan_adik_beradik" name="bilangan_adik_beradik" min="0">
              </div>
              
              <h5>Senarai Adik Beradik (Opsional)</h5>
              <div id="adik-beradik-container">
                <div class="adik-beradik-item form-grid">
                  <div class="form-group">
                    <label>Nama</label>
                    <input type="text" name="senarai_adik_beradik[0][nama]">
                  </div>
                  <div class="form-group">
                    <label>Umur</label>
                    <input type="number" name="senarai_adik_beradik[0][umur]">
                  </div>
                  <div class="form-group">
                    <label>Status</label>
                    <select name="senarai_adik_beradik[0][status]">
                      <option value="">Pilih Status</option>
                      <option value="Hidup">Hidup</option>
                      <option value="Meninggal">Meninggal</option>
                    </select>
                  </div>
                </div>
              </div>
              <button type="button" id="add-adik-beradik" class="btn-secondary">Tambah Adik Beradik</button>
            </div>
            
            <div class="form-section">
              <h3>Maklumat Ibu Bapa</h3>
            <div class="form-grid">
              <div class="form-group">
                <label for="ibu_nama">Nama Ibu</label>
                <input type="text" id="ibu_nama" name="ibu_nama">
              </div>
              
              <div class="form-group">
                <label for="ibu_negeri">Negeri Ibu</label>
                <select id="ibu_negeri" name="ibu_negeri">
                  <option value="">Pilih Negeri</option>
                  <option value="Johor">Johor</option>
                  <option value="Kedah">Kedah</option>
                  <option value="Kelantan">Kelantan</option>
                  <option value="Melaka">Melaka</option>
                  <option value="Negeri Sembilan">Negeri Sembilan</option>
                  <option value="Pahang">Pahang</option>
                  <option value="Perak">Perak</option>
                  <option value="Perlis">Perlis</option>
                  <option value="Pulau Pinang">Pulau Pinang</option>
                  <option value="Sabah">Sabah</option>
                  <option value="Sarawak">Sarawak</option>
                  <option value="Selangor">Selangor</option>
                  <option value="Terengganu">Terengganu</option>
                  <option value="WP Kuala Lumpur">WP Kuala Lumpur</option>
                  <option value="WP Labuan">WP Labuan</option>
                  <option value="WP Putrajaya">WP Putrajaya</option>
                </select>
              </div>
              
              <div class="form-group">
                <label for="ayah_nama">Nama Ayah</label>
                <input type="text" id="ayah_nama" name="ayah_nama">
              </div>
              
              <div class="form-group">
                <label for="ayah_negeri">Negeri Ayah</label>
                <select id="ayah_negeri" name="ayah_negeri">
                  <option value="">Pilih Negeri</option>
                  <option value="Johor">Johor</option>
                  <option value="Kedah">Kedah</option>
                  <option value="Kelantan">Kelantan</option>
                  <option value="Melaka">Melaka</option>
                  <option value="Negeri Sembilan">Negeri Sembilan</option>
                  <option value="Pahang">Pahang</option>
                  <option value="Perak">Perak</option>
                  <option value="Perlis">Perlis</option>
                  <option value="Pulau Pinang">Pulau Pinang</option>
                  <option value="Sabah">Sabah</option>
                  <option value="Sarawak">Sarawak</option>
                  <option value="Selangor">Selangor</option>
                  <option value="Terengganu">Terengganu</option>
                  <option value="WP Kuala Lumpur">WP Kuala Lumpur</option>
                  <option value="WP Labuan">WP Labuan</option>
                  <option value="WP Putrajaya">WP Putrajaya</option>
                </select>
              </div>
              
              <div class="form-group">
                <label for="no_kwsp">No. KWSP</label>
                <input type="text" id="no_kwsp" name="no_kwsp">
              </div>
              
              <div class="form-group">
                <label for="no_perkeso">No. PERKESO</label>
                <input type="text" id="no_perkeso" name="no_perkeso">
              </div>
            </div>
            </div>
          </div>
          
          <!-- Step 2: Maklumat Keluarga -->
          <div class="wizard-step" data-step="2">
            <h4 class="step-title">Maklumat Keluarga</h4>
            
            <div class="form-grid">
              <div class="form-group">
                <label for="status_perkahwinan">Status Perkahwinan *</label>
                <select id="status_perkahwinan" name="status_perkahwinan" required>
                  <option value="">Pilih Status</option>
                  <option value="Bujang">Bujang</option>
                  <option value="Berkahwin">Berkahwin</option>
                  <option value="Bercerai">Bercerai</option>
                  <option value="Balu/Duda">Balu/Duda</option>
                </select>
              </div>
            </div>
            
            <!-- A. Ringkasan Pasangan (PKIR) -->
            <div id="ringkasan-pasangan-section" style="display: none;">
              <div class="form-section">
                <h5>A. Ringkasan Pasangan (PKIR)</h5>
                <p class="form-help">Wajib jika Berkahwin. Maklumat ringkas untuk cipta/validasi hubungan. Profil penuh pasangan akan diurus di Profil KIR → PKIR.</p>
                
                <div class="form-grid">
                  <div class="form-group">
                    <label for="nama_pasangan">Nama Pasangan *</label>
                    <input type="text" id="nama_pasangan" name="nama_pasangan">
                  </div>
                  
                  <div class="form-group">
                    <label for="pasangan_no_kp">No. KP Pasangan *</label>
                    <input type="text" id="pasangan_no_kp" name="pasangan_no_kp" pattern="[0-9]{12}" maxlength="12" placeholder="123456789012">
                  </div>
                  
                  <div class="form-group">
                    <label for="pasangan_status">Status Pasangan *</label>
                    <select id="pasangan_status" name="pasangan_status">
                      <option value="">Pilih Status</option>
                      <option value="Hidup">Hidup</option>
                      <option value="Meninggal">Meninggal</option>
                    </select>
                  </div>
                  
                  <div class="form-group">
                    <label for="tarikh_nikah">Tarikh Nikah *</label>
                    <input type="date" id="tarikh_nikah" name="tarikh_nikah">
                  </div>
                  
                  <div class="form-group">
                    <label for="tarikh_cerai">Tarikh Cerai</label>
                    <input type="date" id="tarikh_cerai" name="tarikh_cerai">
                    <small class="form-help">Jika berkenaan; mesti ≥ Tarikh Nikah</small>
                  </div>
                </div>
                
                <div class="form-group full-width">
                  <label for="pasangan_alamat">Alamat Pasangan</label>
                  <textarea id="pasangan_alamat" name="pasangan_alamat" rows="3" placeholder="Jika berasingan dari alamat KIR"></textarea>
                  <small class="form-help">Opsional - isi jika alamat pasangan berbeza dari alamat KIR</small>
                </div>
              </div>
            </div>
            
            <!-- B. Ahli Isi Rumah (Ringkas) -->
            <div id="ahli-isi-rumah-section" style="display: block;">
              <div class="form-section">
                <div class="section-header-with-action">
                  <h5>B. Ahli Isi Rumah (Ringkas)</h5>
                  <button type="button" id="toggle-air-section" class="btn btn-secondary btn-sm">
                    <i class="fas fa-plus"></i> Tambah AIR (Ringkas)
                  </button>
                </div>
                <p class="form-help">Opsional. Maklumat ringkas ahli isi rumah. Butiran penuh boleh diurus kemudian di Profil KIR.</p>
                
                <div id="air-container" style="display: block;">
                  <style>
                    .air-grid-header {
                      display: grid;
                      grid-template-columns: 1.5fr 2fr 1fr 1.2fr 1.2fr 0.8fr 1.5fr 0.8fr;
                      gap: 10px;
                      padding: 10px;
                      background-color: #f8f9fa;
                      border: 1px solid #dee2e6;
                      font-weight: bold;
                      margin-bottom: 5px;
                    }
                    .air-grid-row {
                      display: grid;
                      grid-template-columns: 1.5fr 2fr 1fr 1.2fr 1.2fr 0.8fr 1.5fr 0.8fr;
                      gap: 10px;
                      padding: 10px;
                      border: 1px solid #dee2e6;
                      margin-bottom: 5px;
                      background-color: white;
                    }
                    .air-cell {
                      display: flex;
                      flex-direction: column;
                      gap: 2px;
                    }
                    .air-cell input, .air-cell select {
                      width: 100%;
                      padding: 5px;
                      border: 1px solid #ccc;
                      border-radius: 3px;
                      font-size: 12px;
                    }
                    .air-remove-btn {
                      background-color: #dc3545;
                      color: white;
                      border: none;
                      padding: 5px 8px;
                      border-radius: 3px;
                      cursor: pointer;
                      font-size: 12px;
                    }
                    .air-remove-btn:hover {
                      background-color: #c82333;
                    }
                  </style>
                  <div class="air-header">
                    <div class="air-grid-header">
                      <span>Nama *</span>
                      <span>No. KP / Tarikh Lahir *</span>
                      <span>Jantina *</span>
                      <span>Hubungan *</span>
                      <span>Status *</span>
                      <span>OKU</span>
                      <span>Pendapatan/Sekolah</span>
                      <span>Tindakan</span>
                    </div>
                  </div>
                  
                  <div id="air-rows">
                    <!-- Dynamic AIR rows will be added here -->
                  </div>
                  
                  <button type="button" id="add-air-row" class="btn btn-outline-primary btn-sm">
                    <i class="fas fa-plus"></i> Tambah Ahli
                  </button>
                </div>
              </div>
            </div>
            
            <div class="info-note">
              <p><strong>Nota:</strong> Maklumat ini akan disimpan sementara sehingga KIR dicipta. Selepas itu, maklumat akan dipindahkan ke jadual yang sesuai.</p>
            </div>
          </div>
          
          <!-- Additional steps would continue here... -->
        </form>
      </div>
    </div>
  `;
}