require('dotenv').config();
const express = require('express');
const cors = require('cors');
const { createClient } = require('@supabase/supabase-js');

const app = express();
const supabaseUrl = process.env.SUPABASE_URL;
const supabaseKey = process.env.SUPABASE_PUBLISHABLE_KEY;
const supabase = supabaseUrl && supabaseKey
    ? createClient(supabaseUrl, supabaseKey)
    : null;

app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.get('/', (req, res) => {
    res.json({
        status: 'OK',
        message: 'Express backend za plesnu školu uspješno radi na Vercelu!'
    });
});

app.get('/api/courses', async (req, res) => {
    if (!supabase) {
        console.error('Supabase is not configured. Set SUPABASE_URL and SUPABASE_PUBLISHABLE_KEY.');
        return res.status(500).json({ error: 'Course data is unavailable' });
    }

    try {
        const { data, error } = await supabase
            .from('Course')
            .select('*')
            .neq('id', 1)
            .order('id');

        if (error) {
            console.error('Failed to fetch courses from Supabase:', error);
            return res.status(500).json({ error: 'Failed to fetch courses' });
        }

        return res.json(data);
    } catch (error) {
        console.error('Failed to fetch courses from Supabase:', error);
        return res.status(500).json({ error: 'Failed to fetch courses' });
    }
});

app.get('/api/courses/private', async (req, res) => {
    if (!supabase) {
        console.error('Supabase is not configured. Set SUPABASE_URL and SUPABASE_PUBLISHABLE_KEY.');
        return res.status(500).json({ error: 'Course data is unavailable' });
    }

    try {
        const { data, error } = await supabase
            .from('Course')
            .select('*')
            .eq('id', 1)
            .maybeSingle();

        if (error) {
            console.error('Failed to fetch private course from Supabase:', error);
            return res.status(500).json({ error: 'Failed to fetch private course' });
        }

        if (!data) {
            return res.status(404).json({ error: 'Private course not found' });
        }

        return res.json(data);
    } catch (error) {
        console.error('Failed to fetch private course from Supabase:', error);
        return res.status(500).json({ error: 'Failed to fetch private course' });
    }
});

app.post('/api/submissions', async (req, res) => {
    if (!supabase) {
        console.error('Supabase is not configured. Set SUPABASE_URL and SUPABASE_PUBLISHABLE_KEY.');
        return res.status(500).json({ error: 'Submission service is unavailable' });
    }

    const submission = req.body;
    if (!submission || typeof submission !== 'object' || Array.isArray(submission) || Object.keys(submission).length === 0) {
        return res.status(400).json({ error: 'Submission data is required' });
    }

    try {
        const { error } = await supabase
            .from('Submission')
            .insert(submission);

        if (error) {
            console.error('Failed to save submission to Supabase:', error);
            return res.status(500).json({ error: 'Failed to save submission' });
        }

        return res.status(201).json({ message: 'Submission saved successfully' });
    } catch (error) {
        console.error('Failed to save submission to Supabase:', error);
        return res.status(500).json({ error: 'Failed to save submission' });
    }
});

app.post('/api/inquiries', async (req, res) => {
    if (!supabase) {
        console.error('Supabase is not configured. Set SUPABASE_URL and SUPABASE_PUBLISHABLE_KEY.');
        return res.status(500).json({ error: 'Inquiries service is unavailable' });
    }

    const inquiry = req.body;
    if (!inquiry || typeof inquiry !== 'object' || Array.isArray(inquiry) || Object.keys(inquiry).length === 0) {
        return res.status(400).json({ error: 'Inquiry data is required' });
    }

    try {
        const { error } = await supabase
            .from('Inquiry')
            .insert(inquiry);

        if (error) {
            console.error('Failed to save inquiry to Supabase:', error);
            return res.status(500).json({ error: 'Failed to save inquiry' });
        }

        return res.status(201).json({ message: 'Inquiry saved successfully' });
    } catch (error) {
        console.error('Failed to save inquiry to Supabase:', error);
        return res.status(500).json({ error: 'Failed to save inquiry' });
    }
});

const PORT = process.env.PORT || 3000;
if (process.env.NODE_ENV !== 'production') {
    app.listen(PORT, () => {
        console.log(`Server lokalno radi na http://localhost:${PORT}`);
    });
}

module.exports = app;