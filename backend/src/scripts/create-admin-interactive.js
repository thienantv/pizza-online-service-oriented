const bcryptjs = require('bcryptjs');
const mysql = require('mysql2/promise');
const readline = require('readline');

const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout
});

const question = (prompt) => new Promise((resolve) => {
  rl.question(prompt, (answer) => {
    resolve(answer);
  });
});

const createAdminInteractive = async () => {
  try {
    console.log('\n' + '='.repeat(50));
    console.log('⚙️  ADMIN ACCOUNT CREATION WIZARD');
    console.log('='.repeat(50) + '\n');

    // Get database connection details
    const host = await question('📍 Database Host (default: localhost): ') || 'localhost';
    const port = parseInt(await question('🔌 Database Port (default: 3306): ') || '3306');
    const user = await question('👤 Database User (default: root): ') || 'root';
    const password = await question('🔐 Database Password: ');
    const dbname = await question('💾 Database Name (default: pizza_online): ') || 'pizza_online';

    console.log('\n🔌 Đang kết nối database...');

    // Connect to database
    const connection = await mysql.createConnection({
      host,
      port,
      user,
      password: password || undefined,
      database: dbname
    });

    console.log('✅ Kết nối database thành công\n');

    // Get admin details
    console.log('='.repeat(50));
    console.log('📝 THÔNG TIN TÀI KHOẢN ADMIN');
    console.log('='.repeat(50) + '\n');

    const email = await question('📧 Email: ');
    const fullname = await question('👤 Full Name: ');
    const adminPassword = await question('🔐 Password: ');
    const phone = await question('📱 Phone (optional): ') || '';
    const address = await question('📍 Address (optional): ') || '';

    // Check if email exists
    const [existing] = await connection.execute(
      'SELECT id FROM users WHERE email = ?',
      [email]
    );

    if (existing.length > 0) {
      console.log('\n❌ Email này đã tồn tại trong hệ thống!');
      await connection.end();
      rl.close();
      return;
    }

    // Hash password
    console.log('\n🔐 Mã hóa password...');
    const hashedPassword = await bcryptjs.hash(adminPassword, 10);

    // Insert admin
    const [result] = await connection.execute(
      `INSERT INTO users (email, mat_khau, ten, vai_tro, so_dien_thoai, dia_chi, is_active) 
       VALUES (?, ?, ?, ?, ?, ?, 1)`,
      [email, hashedPassword, fullname, 'admin', phone, address]
    );

    console.log('\n' + '='.repeat(50));
    console.log('✅ TÀI KHOẢN ADMIN ĐÃ TẠO THÀNH CÔNG!');
    console.log('='.repeat(50));
    console.log('\n📧 Email:        ' + email);
    console.log('🔐 Password:     ' + adminPassword);
    console.log('👤 Full Name:    ' + fullname);
    console.log('📱 Phone:        ' + (phone || 'N/A'));
    console.log('📍 Address:      ' + (address || 'N/A'));
    console.log('🎯 Role:         admin');
    console.log('\n' + '='.repeat(50));
    console.log('⚠️  QUAN TRỌNG: Thay đổi password ngay');
    console.log('   sau khi đăng nhập lần đầu!');
    console.log('='.repeat(50) + '\n');

    await connection.end();
    rl.close();

  } catch (error) {
    console.error('\n❌ LỖI:', error.message);
    rl.close();
    process.exit(1);
  }
};

createAdminInteractive();
