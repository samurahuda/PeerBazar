import * as jobService from '$lib/services/jobService';

export async function getVolunteerJobs() {
    return jobService.getVolunteerJobs();
}

export async function getJobById(jobId: number) {
    return jobService.getJobById(jobId);
}