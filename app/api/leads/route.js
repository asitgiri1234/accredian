let leadsStore = [];

export async function POST(request) {
  try {
    const body = await request.json();
    const { name, email, phone } = body;

    if (!name || !email || !phone) {
      return Response.json(
        { error: "Name, email, and phone are required." },
        { status: 400 }
      );
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      return Response.json(
        { error: "Please provide a valid email address." },
        { status: 400 }
      );
    }

    const lead = {
      id: Date.now().toString(),
      name: name.trim(),
      email: email.trim().toLowerCase(),
      phone: phone.trim(),
      createdAt: new Date().toISOString(),
    };

    leadsStore.push(lead);

    console.log("[Lead Captured]", lead);
    console.log(`[Total Leads] ${leadsStore.length}`);

    return Response.json(
      { success: true, message: "Lead captured successfully.", lead },
      { status: 201 }
    );
  } catch (err) {
    console.error("[API Error]", err);
    return Response.json(
      { error: "Internal server error." },
      { status: 500 }
    );
  }
}

export async function GET() {
  return Response.json({ leads: leadsStore, count: leadsStore.length });
}
