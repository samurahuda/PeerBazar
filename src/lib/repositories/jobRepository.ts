import { supabase } from '$lib/server/supabaseClient';
import type { Job } from '$lib/models/jobModel';

export async function getVolunteerJobs(): Promise<Job[]> {
    const { data, error } = await supabase
        .from('volunteer_posts')
        .select('*')
        .order('created_at', { ascending: false });

    if (error) {
        console.error('Error fetching jobs from repository:', error.message);
        throw new Error('Failed to fetch volunteer jobs.');
    }
    return data || [];
}

export async function createVolunteerJob(job: Omit<Job, 'id' | 'created_at'>): Promise<void> {
    const { error } = await supabase.from('volunteer_posts').insert({
        job_title: job.job_title,
        description: job.description,
        seller_id: job.seller_id
    });

    if (error) {
        console.error('Failed to post job in repository:', error.message);
        throw new Error('Failed to post job.');
    }
}

export async function getJobById(jobId: number): Promise<Job | null> {
    const { data, error } = await supabase
        .from('volunteer_posts')
        .select('*')
        .eq('id', jobId)
        .single();

    if (error) {
        console.error('Error loading job from repository:', error.message);
        throw new Error('Failed to load job details.');
    }
    return data;
}

export async function createJobApplication(jobId: number, applicantPhone: string): Promise<void> {
    const { error } = await supabase
        .from('volunteer_applications')
        .insert([{ job_id: jobId, applicant_phone: applicantPhone }]);

    if (error) {
        console.error('Error creating job application in repository:', error); // Log the full error object
        throw new Error('Failed to create job application: ' + error.message); // Include Supabase error message
    }
}
