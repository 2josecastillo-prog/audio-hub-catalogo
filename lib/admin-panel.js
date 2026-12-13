export const adminPanel = `
<main class="shell admin-page">
    <header class="admin-header">
      <div><p class="admin-brand">AUDIO HUB</p><h1>Administrar catálogo</h1></div>
      <nav aria-label="Administración" class="admin-actions">
        <a class="button button-outline" href="/">Ver catálogo</a>
        <form action="/admin" method="post"><input type="hidden" name="action" value="logout"><button class="button button-outline" type="submit">Cerrar sesión</button></form>
      </nav>
    </header>
    <div class="admin-layout">
      <aside class="admin-list">
        <button type="button" class="button button-dark" id="add-product" disabled>Nuevo producto</button>
        <h2>Productos</h2>
        <ul id="admin-products" aria-label="Productos del catálogo"></ul>
      </aside>
      <section class="admin-card" aria-labelledby="edit-title">
        <h2 id="edit-title">Nuevo producto</h2>
        <p id="admin-status" role="status" aria-live="polite">Cargando productos…</p>
        <form id="product-form">
          <fieldset id="product-fields" disabled>
            <div class="admin-fields">
              <label>Nombre<input name="name" required maxlength="90" /></label>
              <label>Categoría<select name="category">
                <option value="iem">Monitores IEM</option>
                <option value="adapter">Adaptadores Bluetooth</option>
                <option value="accessory">Accesorios</option>
              </select></label>
              <label>Precio regular (RD$)<input name="price" type="number" min="1" max="99999999" step="1" required /></label>
              <label>Precio de oferta (RD$)<input name="offerPrice" type="number" min="1" max="99999999" step="1" placeholder="Opcional" /></label>
              <label class="admin-wide">Descripción<textarea name="description" rows="3" maxlength="600" required /></label>
              <label class="admin-wide">Características destacadas<textarea name="highlights" rows="3" placeholder="Una característica por línea" /></label>
              <label class="admin-wide">Especificaciones<textarea name="specs" rows="3" placeholder="Ejemplo: Impedancia: 29 Ω" /><small>Escribe una especificación por línea, con el nombre y el valor separados por dos puntos.</small></label>
              <label class="admin-wide">Foto del producto<input name="photo" type="file" accept="image/jpeg,image/png,image/webp" /></label>
              <img id="photo-preview" alt="Vista previa del producto" width="128" height="128" class="admin-photo" hidden />
              <label class="admin-checkbox"><input type="checkbox" name="published" checked /> Mostrar en el catálogo</label>
            </div>
            <button class="button button-dark" type="submit">Guardar producto</button>
          </fieldset>
        </form>
      </section>
    </div>
    <script src="/admin.js" type="module"></script>
  </main>
`;
