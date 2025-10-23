import { NextRequest, NextResponse } from 'next/server';

export async function POST(request: NextRequest) {
  try {
    const formData = await request.formData();
    const image = formData.get('image') as File;

    if (!image) {
      return NextResponse.json(
        { success: false, error: 'Resim bulunamadı' },
        { status: 400 }
      );
    }

    // Burada model API'nize istek gönderin
    // const response = await fetch('YOUR_MODEL_API_ENDPOINT', {
    //   method: 'POST',
    //   body: formData,
    // });
    // const result = await response.json();

    // Mock response
    const diseases = ['Sağlıklı', 'Septoria Tritici Blotch', 'Fusarium Blight', 'Rust'];
    const mockResult = {
      success: true,
      data: {
        id: Date.now().toString(),
        disease: diseases[Math.floor(Math.random() * diseases.length)],
        confidence: Math.random() * 0.4 + 0.6,
        recommendations:
          'Fungal ilaçlar kullanın veya hastalıksa sağlıklı bitki önerileri',
        imageName: image.name,
        timestamp: new Date().toISOString(),
      },
    };

    return NextResponse.json(mockResult);
  } catch (error) {
    console.error('API hatası:', error);
    return NextResponse.json(
      { success: false, error: 'Teşhis işlemi başarısız' },
      { status: 500 }
    );
  }
}