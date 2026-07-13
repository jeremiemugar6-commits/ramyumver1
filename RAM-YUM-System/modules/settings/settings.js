export async function renderSettings() {
    document.getElementById('appContent').innerHTML = `
        <div class="card">
            <h2 style="margin-bottom:16px;">System Settings</h2>
            <p style="color:var(--text-secondary);">Application settings and user management (Admin only).</p>
        </div>
    `;
}