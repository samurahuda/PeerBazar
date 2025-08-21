import * as jobRepo from '$lib/repositories/jobRepository';
import type { Job } from '$lib/models/jobModel';

export async function getVolunteerJobs(): Promise<Job[]> {
    return jobRepo.getVolunteerJobs();
}

export async function getJobById(jobId: number): Promise<Job | null> {
    return jobRepo.getJobById(jobId);
}

export async function createJobApplication(application: { job_id: number; applicant_phone: string }): Promise<void> {
    await jobRepo.createJobApplication(application.job_id, application.applicant_phone);
}
