import { NextResponse } from 'next/server';
import prisma from '@/lib/prisma';
import { hash } from 'bcryptjs';

export async function GET() {
  try {
    // 1. Create User
    const password = await hash('password123', 12);
    const username = 'tech-repair-blida';
    
    const user = await prisma.user.upsert({
      where: { email: 'tech@blida.com' },
      update: {},
      create: {
        email: 'tech@blida.com',
        username,
        password,
        name: 'Ahmed Tech',
        role: 'BUSINESS',
        subscriptionTier: 'PRO',
        // Creating the Business Profile linked to this user
        businessProfile: {
           create: {
              businessName: 'Tech Repair Blida',
              logo: 'https://images.unsplash.com/photo-1621905251189-08b45d6a269e?q=80&w=1000&auto=format&fit=crop',
              banner: 'https://images.unsplash.com/photo-1550009158-9ebf69173e03?q=80&w=2000&auto=format&fit=crop',
              description: 'The #1 Repair Shop in Blida. We fix iPhones, Laptops, and sell premium spare parts.',
              address: '12 Rue des Martyrs, Blida Centre',
              verified: true,
              workingHours: JSON.stringify({ open: "08:00", close: "18:00" }),
              socialFacebook: 'facebook.com/techrepair',
              socialInstagram: 'instagram.com/techrepair'
           }
        }
      }
    });

    // 2. Clear existing items for this user to avoid duplicates if re-run
    await prisma.marketplaceItem.deleteMany({
        where: { sellerId: user.id }
    });

    // 3. Create Items
    // We need a category ID first. Let's find or create 'phones'
    let category = await prisma.category.findFirst({ where: { slug: 'phones-parts' } });
    if (!category) {
        category = await prisma.category.create({
            data: { name: 'Phones & Parts', nameAr: 'هواتف', nameFr: 'Téléphones', slug: 'phones-parts' }
        });
    }

    await prisma.marketplaceItem.createMany({
        data: [
            {
                title: 'iPhone 13 Pro Max Screen (Original)',
                description: 'Removed from iCloud locked device. 100% Original Apple.',
                slug: `iphone-13-screen-${Date.now()}`,
                price: 35000,
                condition: 'LIKE_NEW',
                status: 'ACTIVE',
                sellerId: user.id,
                wilayaId: 9, // Blida
                categoryId: category.id,
                brand: 'Apple',
                quantity: 5
            },
            {
                title: 'Samsung S21 Ultra Motherboard',
                description: 'Working perfectly. 256GB / 12GB RAM.',
                slug: `s21-motherboard-${Date.now()}`,
                price: 28000,
                condition: 'GOOD',
                status: 'ACTIVE',
                sellerId: user.id,
                wilayaId: 9,
                categoryId: category.id,
                brand: 'Samsung',
                quantity: 1
            },
            {
                title: 'Thermal Paste MX-4 (Bulk)',
                description: 'Original Arctic MX-4. 20g tube.',
                slug: `mx4-thermal-${Date.now()}`,
                price: 4500,
                condition: 'NEW',
                status: 'ACTIVE',
                sellerId: user.id,
                wilayaId: 9,
                categoryId: category.id,
                brand: 'Arctic',
                quantity: 50
            }
        ]
    });

    // We can't use createMany for relations like images easily, skipping images for now to keep it simple,
    // or we'd loop. The placeholder image logic will handle missing images.

    return NextResponse.json({ success: true, message: 'Shop seeded! Go to /shops/tech-repair-blida' });

  } catch (error) {
    console.error(error);
    return NextResponse.json({ success: false, error: 'Seed failed' }, { status: 500 });
  }
}
