CREATE TABLE api_request_logs (
    request_id UUID PRIMARY KEY,
    started_at TIMESTAMPTZ NOT NULL,
    method VARCHAR(10) NOT NULL,
    route TEXT NOT NULL,
    status_code SMALLINT NOT NULL CHECK (status_code BETWEEN 100 AND 599),
    duration_ms BIGINT NOT NULL CHECK (duration_ms >= 0)
);

CREATE INDEX idx_api_request_logs_started_at ON api_request_logs (started_at DESC);
CREATE INDEX idx_api_request_logs_route_started_at ON api_request_logs (route, started_at DESC);

CREATE TABLE scheduled_job_logs (
    run_id UUID PRIMARY KEY,
    started_at TIMESTAMPTZ NOT NULL,
    job_name VARCHAR(100) NOT NULL,
    duration_ms BIGINT NOT NULL CHECK (duration_ms >= 0),
    status VARCHAR(10) NOT NULL,
    affected_count INTEGER CHECK (affected_count >= 0),
    error_type TEXT,
    CONSTRAINT scheduled_job_logs_result_check CHECK (
        (status = 'SUCCESS' AND affected_count IS NOT NULL AND error_type IS NULL)
        OR (status = 'FAILED' AND affected_count IS NULL AND error_type IS NOT NULL)
    )
);

CREATE INDEX idx_scheduled_job_logs_started_at ON scheduled_job_logs (started_at DESC);
CREATE INDEX idx_scheduled_job_logs_job_started_at ON scheduled_job_logs (job_name, started_at DESC);
