import { NextRequest, NextResponse } from 'next/server';

export async function POST(request: NextRequest) {
  console.log('===== Generate API called =====');

  try {
    const body = await request.json();
    console.log('Request body:', JSON.stringify(body, null, 2));

    const { projectName, tagline, features, theme } = body;

    if (!projectName || !tagline || !features) {
      console.error('Missing required fields');
      return NextResponse.json(
        { error: 'Missing required fields: projectName, tagline, features', code: '' },
        { status: 400 }
      );
    }

    // 构建提示词
    const featureList = features.split('\n').filter((f: string) => f.trim()).slice(0, 3);
    console.log('Feature list:', featureList);

    const prompt = `Generate a simple single-file HTML landing page for "${projectName}".

Tagline: "${tagline}"
Features: ${featureList.join(', ')}
Theme: ${theme || 'dark'}

KEEP IT VERY SIMPLE - single page, one view

Requirements:
1. Use Tailwind CSS via CDN
2. Just ONE section: centered hero with title, tagline, and features list
3. Add 1-2 CTA buttons at bottom
4. Simple, minimal styling
5. Under 100 lines of HTML total

Styling:
- dark: bg-gray-900 text-white
- light: bg-white text-gray-900
- colorful: bg-gradient-to-br from-purple-600 to-blue-500 text-white

Generate ONLY HTML code.`;

    // 调用 MiniMax API
    const aiResponse = await fetch('https://api.minimax.chat/v1/text/chatcompletion_v2', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${process.env.OPENAI_API_KEY}`
      },
      body: JSON.stringify({
        model: 'MiniMax-M2.5',
        messages: [
          {
            role: 'system',
            content: 'You are an expert web developer. Generate beautiful, modern landing pages with Tailwind CSS. Output only HTML code without any markdown formatting or explanations.'
          },
          {
            role: 'user',
            content: prompt
          }
        ],
        temperature: 0.5,
        max_tokens: 4000
      })
    });

    if (!aiResponse.ok) {
      const errorText = await aiResponse.text();
      console.error('AI API response not ok:', aiResponse.status, errorText);
      throw new Error(`AI API error: ${errorText}`);
    }

    const aiData = await aiResponse.json();
    console.log('AI Response:', {
      finish_reason: aiData.choices?.[0]?.finish_reason,
      has_content: !!aiData.choices?.[0]?.message?.content,
      content_length: aiData.choices?.[0]?.message?.content?.length || 0
    });

    const finishReason = aiData.choices?.[0]?.finish_reason;
    const generatedCode = aiData.choices?.[0]?.message?.content || '';

    if (finishReason === 'length') {
      console.error('Response was truncated due to max_tokens limit');
      throw new Error('Generated content was too long. Please try again or simplify your request.');
    }

    if (!generatedCode || generatedCode.trim().length === 0) {
      console.error('Empty code received from AI');
      throw new Error('AI returned empty response. Please try again.');
    }

    // 检查是否包含有效的HTML
    if (!generatedCode.includes('<!DOCTYPE html>') && !generatedCode.includes('<html')) {
      console.error('Response does not contain valid HTML');
      // 如果不是HTML，可能是推理内容，尝试提取
      console.log('Raw content preview:', generatedCode.substring(0, 500));
      throw new Error('AI did not return valid HTML. Please try again.');
    }

    // 清理可能的markdown代码块
    const cleanCode = generatedCode
      .replace(/^```html\n?/, '')
      .replace(/^```\n?$/, '')
      .trim();

    console.log('Clean code length:', cleanCode.length);

    if (cleanCode.length < 100) {
      console.error('Cleaned code is too short:', cleanCode);
      throw new Error('Generated content is incomplete. Please try again.');
    }

    return NextResponse.json({ code: cleanCode });
  } catch (error) {
    console.error('Generate error:', error);
    return NextResponse.json(
      {
        error: error instanceof Error ? error.message : 'Failed to generate landing page',
        code: ''
      },
      { status: 500 }
    );
  }
}
