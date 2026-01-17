async function testMessages() {
    const baseUrl = 'http://localhost:3000/api/messages';

    // Note: To test this properly we need a valid session.
    // Since we are running outside the browser, we might just check if the endpoint returns 401 as expected.

    console.log('Testing GET /api/messages (without session)...');
    try {
        const response = await fetch(`${baseUrl}?bookingId=123`);
        console.log('GET Status:', response.status);
        const data = await response.json();
        console.log('GET Data:', data);
    } catch (error) {
        console.error('GET Error:', error);
    }

    console.log('\nTesting POST /api/messages (without session)...');
    try {
        const response = await fetch(baseUrl, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
                bookingId: '123',
                recipientId: '456',
                content: 'Test message',
            }),
        });
        console.log('POST Status:', response.status);
        const data = await response.json();
        console.log('POST Data:', data);
    } catch (error) {
        console.error('POST Error:', error);
    }
}

testMessages();
