<?php

namespace Tests;

use Illuminate\Foundation\Testing\TestCase as BaseTestCase;

abstract class TestCase extends BaseTestCase
{
    protected function setUp(): void
    {
        parent::setUp();

        $hotFile = public_path('hot');
        if (! file_exists($hotFile)) {
            file_put_contents($hotFile, 'http://localhost:5173');
        }
    }

    protected function tearDown(): void
    {
        $hotFile = public_path('hot');
        if (file_exists($hotFile)) {
            unlink($hotFile);
        }

        parent::tearDown();
    }
}
